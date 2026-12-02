import os
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
import imageio_ffmpeg
import subprocess
import wave

FFMPEG_EXE = imageio_ffmpeg.get_ffmpeg_exe()

def generate_portrait_and_og():
    print("Generating portrait-bust.webp and og.jpg from new bench photo...")
    base = Image.open('cleaned_perfect.png').convert('RGB')
    
    # Head and shirt crop from new image:
    # Face is at x: 380..580, y: 10..320
    # For a 480x600 portrait (ratio 4:5):
    # Take width = 360, height = 450 centered around x=480, y=170
    cx = 480
    cy = 175
    crop_w = 340
    crop_h = int(crop_w * (600 / 480)) # 425
    x1 = cx - crop_w // 2
    y1 = cy - crop_h // 2
    if y1 < 0: y1 = 0
    x2 = x1 + crop_w
    y2 = y1 + crop_h

    crop_head = base.crop((x1, y1, x2, y2))
    portrait = crop_head.resize((480, 600), Image.Resampling.LANCZOS)
    portrait.save('public/portrait-bust.webp', 'WEBP', quality=95)
    print("Saved public/portrait-bust.webp (480x600)")

    # OG Image 1200x630
    og = Image.new('RGB', (1200, 630), color='#f4f2ee')
    p_og = portrait.resize((360, 450), Image.Resampling.LANCZOS)
    og.paste(p_og, (750, 90))
    
    # Draw branding text
    draw = ImageDraw.Draw(og)
    # Background subtle border for card
    draw.rectangle([748, 88, 1112, 542], outline='#d0cdc5', width=1)
    
    og.save('public/og.jpg', 'JPEG', quality=90)
    print("Saved public/og.jpg (1200x630)")

def build_talking_video():
    print("Building talking video with mouth and hand movement...")
    base = Image.open('cleaned_perfect.png').convert('RGB')
    base_arr = np.array(base, dtype=np.float32)
    h, w, _ = base_arr.shape # 1024, 935

    # 1. Read audio speech envelope
    audio_path = 'speech_10s.wav'
    if not os.path.exists(audio_path):
        raise FileNotFoundError("speech_10s.wav not found")
        
    with wave.open(audio_path, 'r') as wf:
        framerate = wf.getframerate()
        audio = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16)

    total_frames = 240
    fps = 24
    samples_per_frame = int(framerate / fps)

    rms_list = []
    for i in range(total_frames):
        start = i * samples_per_frame
        end = min(len(audio), (i + 1) * samples_per_frame)
        if start < len(audio):
            chunk = audio[start:end].astype(np.float32)
            rms = np.sqrt(np.mean(chunk**2)) if len(chunk) > 0 else 0
        else:
            rms = 0
        rms_list.append(rms)

    rms_arr = np.array(rms_list)
    active_rms = rms_arr[rms_arr > 0]
    p95 = np.percentile(active_rms, 95) if len(active_rms) > 0 else 1.0
    norm_rms = np.clip(rms_arr / p95, 0.0, 1.0)
    # Smooth audio envelope slightly
    smoothed_rms = np.convolve(norm_rms, [0.15, 0.7, 0.15], mode='same')

    # Precompute coordinate grids for mouth and hand regions
    # Instead of warping whole 1024x935 (which takes too long),
    # warp localized patches and composite them!
    
    # Patch A: Mouth region [160:225, 415:495]
    my0, my1 = 160, 225
    mx0, mx1 = 415, 495
    mouth_grid_y, mouth_grid_x = np.mgrid[my0:my1, mx0:mx1].astype(np.float32)
    mouth_dist = ((mouth_grid_x - 452) / 22.0)**2 + ((mouth_grid_y - 192) / 16.0)**2
    mouth_weight = np.exp(-mouth_dist * 2.0)
    mouth_weight[mouth_grid_y < 183] = 0

    # Patch B: Hand typing region [410:495, 400:490]
    hy0, hy1 = 410, 495
    hx0, hx1 = 400, 490
    hand_grid_y, hand_grid_x = np.mgrid[hy0:hy1, hx0:hx1].astype(np.float32)
    hand_dist = ((hand_grid_x - 446) / 30.0)**2 + ((hand_grid_y - 452) / 22.0)**2
    hand_weight = np.exp(-hand_dist * 2.0)

    temp_frames_dir = 'temp_talking_frames'
    os.makedirs(temp_frames_dir, exist_ok=True)

    # Scale target dimensions: 768 x 960
    # In base image (935, 1024), scale by 768/935 = 0.8214
    scale = 768.0 / 935.0
    target_w = 768
    target_h = 960
    scaled_w = 768
    scaled_h = int(1024 * scale) # ~841
    y_offset = (target_h - scaled_h) // 2 # ~59px offset from top

    print(f"Rendering {total_frames} animated frames with mouth speaking and hand typing...")

    for i in range(total_frames):
        speech_val = smoothed_rms[i]
        
        # Mouth opening amount (drops 0 to 4.2 px based on speech volume)
        # Add micro-vibrations for phonetic syllables
        syllable_osc = (math.sin(i * 1.9) + 1.0) * 0.5
        mouth_open = speech_val * (2.8 + 1.4 * syllable_osc)

        # Hand typing movement:
        # Fast rhythm ~4 Hz typing cadence
        typing_freq = 0.85
        hand_tap = math.sin(i * typing_freq * math.pi) * 2.2
        wrist_sway = math.cos(i * 0.3) * 0.8
        hand_dy = hand_tap
        hand_dx = wrist_sway

        # Torso breath
        breath_dy = math.sin(i / total_frames * 4 * math.pi) * 0.8

        # Copy base array
        frame_arr = base_arr.copy()

        # 1. Warp hand patch
        h_dy_map = hand_weight * hand_dy
        h_dx_map = hand_weight * hand_dx
        h_src_y = np.clip(hand_grid_y - h_dy_map, 0, h - 1)
        h_src_x = np.clip(hand_grid_x - h_dx_map, 0, w - 1)
        
        hy0_idx = np.floor(h_src_y).astype(int)
        hy1_idx = np.clip(hy0_idx + 1, 0, h - 1)
        hx0_idx = np.floor(h_src_x).astype(int)
        hx1_idx = np.clip(hx0_idx + 1, 0, w - 1)
        hwy = (h_src_y - hy0_idx)[:, :, np.newaxis]
        hwx = (h_src_x - hx0_idx)[:, :, np.newaxis]
        
        hand_patch = (
            (base_arr[hy0_idx, hx0_idx] * (1 - hwx) + base_arr[hy0_idx, hx1_idx] * hwx) * (1 - hwy) +
            (base_arr[hy1_idx, hx0_idx] * (1 - hwx) + base_arr[hy1_idx, hx1_idx] * hwx) * hwy
        )
        frame_arr[hy0:hy1, hx0:hx1] = hand_patch

        # 2. Warp mouth patch
        if mouth_open > 0.15:
            m_dy_map = mouth_weight * mouth_open
            m_src_y = np.clip(mouth_grid_y - m_dy_map, 0, h - 1)
            m_src_x = mouth_grid_x
            
            my0_idx = np.floor(m_src_y).astype(int)
            my1_idx = np.clip(my0_idx + 1, 0, h - 1)
            mx0_idx = np.floor(m_src_x).astype(int)
            mwy = (m_src_y - my0_idx)[:, :, np.newaxis]
            
            mouth_patch = (
                base_arr[my0_idx, mx0_idx] * (1 - mwy) +
                base_arr[my1_idx, mx0_idx] * mwy
            )
            
            # Subtle lip parting shadow if opening > 1.2px
            if mouth_open > 1.2:
                seam_y = 184 - my0
                seam_x_center = 452 - mx0
                for dy in range(1, int(round(mouth_open)) + 1):
                    sy = seam_y + dy
                    if 0 <= sy < (my1 - my0):
                        for sx in range(seam_x_center - 12, seam_x_center + 13):
                            if 0 <= sx < (mx1 - mx0):
                                dist_c = abs(sx - seam_x_center) / 13.0
                                if dist_c < 1.0:
                                    falloff = (math.cos(dist_c * math.pi) + 1.0) * 0.5
                                    cavity_col = [70, 35, 35] if dy > 1 else [180, 160, 155]
                                    for c_idx in range(3):
                                        mouth_patch[sy, sx, c_idx] = (
                                            mouth_patch[sy, sx, c_idx] * (1 - falloff * 0.75) +
                                            cavity_col[c_idx] * (falloff * 0.75)
                                        )

            frame_arr[my0:my1, mx0:mx1] = mouth_patch

        # Convert to PIL Image
        pil_frame = Image.fromarray(np.uint8(np.clip(frame_arr, 0, 255)))
        
        # Scale to canvas
        scaled_frame = pil_frame.resize((scaled_w, scaled_h), Image.Resampling.LANCZOS)
        
        # Composite onto 768x960 pure white canvas with vertical breathing offset
        final_canvas = Image.new('RGB', (target_w, target_h), color=(255, 255, 255))
        final_canvas.paste(scaled_frame, (0, int(y_offset + breath_dy)))
        
        final_canvas.save(f"{temp_frames_dir}/frame_{i:04d}.png")

    print("All frames rendered. Encoding MP4 and WebM with speech audio...")

    # Encode hero.mp4
    subprocess.run([
        FFMPEG_EXE, '-y',
        '-framerate', '24',
        '-i', f'{temp_frames_dir}/frame_%04d.png',
        '-i', audio_path,
        '-c:v', 'libx264',
        '-pix_fmt', 'yuv420p',
        '-crf', '22',
        '-preset', 'slow',
        '-c:a', 'aac',
        '-b:a', '96k',
        '-movflags', '+faststart',
        '-shortest',
        'public/hero/hero.mp4'
    ], check=True)
    print("Saved public/hero/hero.mp4")

    # Encode hero.webm
    subprocess.run([
        FFMPEG_EXE, '-y',
        '-framerate', '24',
        '-i', f'{temp_frames_dir}/frame_%04d.png',
        '-i', audio_path,
        '-c:v', 'libvpx-vp9',
        '-crf', '34',
        '-b:v', '0',
        '-c:a', 'libopus',
        '-b:a', '80k',
        '-shortest',
        'public/hero/hero.webm'
    ], check=True)
    print("Saved public/hero/hero.webm")

    # Clean up temp frames
    for f in os.listdir(temp_frames_dir):
        os.remove(os.path.join(temp_frames_dir, f))
    os.rmdir(temp_frames_dir)
    print("Pipeline finished successfully!")

if __name__ == '__main__':
    generate_portrait_and_og()
    build_talking_video()
