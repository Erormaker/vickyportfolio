import os
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
import imageio_ffmpeg
import subprocess
import wave

FFMPEG_EXE = imageio_ffmpeg.get_ffmpeg_exe()

def build_pristine_standing_character():
    print("Preparing 768x960 pristine character...")
    # Use extracted_p0_img0_1672x941.png which has 100% complete trousers and shoes
    img = Image.open('extracted_p0_img0_1672x941.png').convert('RGB')
    cw, ch = img.size # 1672, 941
    
    # Target 768x960
    # Center on 836, height 941
    crop_w = int(ch * (768.0 / 960.0)) # 752
    x1 = (cw // 2) - crop_w // 2
    x2 = x1 + crop_w
    y1, y2 = 0, ch

    cropped = img.crop((x1, y1, x2, y2))
    base_768 = cropped.resize((768, 960), Image.Resampling.LANCZOS)
    
    # Pure white background
    np_base = np.array(base_768, dtype=np.uint8)
    # Mask out background near white (> 242)
    bg_mask = (np_base[:, :, 0] > 240) & (np_base[:, :, 1] > 240) & (np_base[:, :, 2] > 240)
    # Do not whiten shirt buttons or highlights inside body
    # Only pixels connected to borders or x < 200 or x > 560
    y_idx, x_idx = np.mgrid[0:960, 0:768]
    outer_mask = (x_idx < 220) | (x_idx > 548) | (y_idx < 50)
    bg_mask = bg_mask & outer_mask
    np_base[bg_mask] = [255, 255, 255]
    
    clean_img = Image.fromarray(np_base)
    clean_img.save('standing_clean_768x960.png')
    print("Saved standing_clean_768x960.png")
    return clean_img

def export_portrait_and_og(base_img):
    print("Generating portrait-bust.webp and og.jpg...")
    # Crop head and shoulders: x around 384, y around 130
    cx = 384
    cy = 150
    crop_w = 260
    crop_h = int(crop_w * (600 / 480)) # 325
    x1 = cx - crop_w // 2
    y1 = cy - crop_h // 2
    x2 = x1 + crop_w
    y2 = y1 + crop_h

    crop_head = base_img.crop((x1, y1, x2, y2))
    portrait = crop_head.resize((480, 600), Image.Resampling.LANCZOS)
    portrait.save('public/portrait-bust.webp', 'WEBP', quality=95)
    print("Saved public/portrait-bust.webp (480x600)")

    og = Image.new('RGB', (1200, 630), color='#f4f2ee')
    p_og = portrait.resize((360, 450), Image.Resampling.LANCZOS)
    og.paste(p_og, (750, 90))
    og.save('public/og.jpg', 'JPEG', quality=90)
    print("Saved public/og.jpg (1200x630)")

def render_standing_talking_video(base_img):
    print("Rendering standing talking video with mouth and hand motion...")
    base_arr = np.array(base_img, dtype=np.float32)
    h, w, _ = base_arr.shape # 960, 768

    audio_path = 'speech_10s.wav'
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
    smoothed_rms = np.convolve(norm_rms, [0.2, 0.6, 0.2], mode='same')

    # Mouth coordinate grid in 768x960:
    # Mouth center: cx=372, cy=147
    # Chin goes down to 170
    my0, my1 = 136, 178
    mx0, mx1 = 352, 396
    m_grid_y, m_grid_x = np.mgrid[my0:my1, mx0:mx1].astype(np.float32)
    m_dx = np.abs(m_grid_x - 372) / 14.0
    m_curve = np.clip(np.cos(m_dx * np.pi / 2.0), 0.0, 1.0)

    # Hand/Arm pockets coordinate grid:
    # Left arm/hand: [460:560, 260:340]
    # Right arm/hand: [460:560, 420:500]
    ly0, ly1 = 460, 560
    lx0, lx1 = 260, 340
    l_grid_y, l_grid_x = np.mgrid[ly0:ly1, lx0:lx1].astype(np.float32)
    l_dist = ((l_grid_x - 300) / 28.0)**2 + ((l_grid_y - 510) / 32.0)**2
    l_weight = np.exp(-l_dist * 2.0)

    ry0, ry1 = 460, 560
    rx0, rx1 = 420, 500
    r_grid_y, r_grid_x = np.mgrid[ry0:ry1, rx0:rx1].astype(np.float32)
    r_dist = ((r_grid_x - 460) / 28.0)**2 + ((r_grid_y - 510) / 32.0)**2
    r_weight = np.exp(-r_dist * 2.0)

    temp_dir = 'temp_standing_frames'
    os.makedirs(temp_dir, exist_ok=True)

    for i in range(total_frames):
        speech_val = smoothed_rms[i]
        syllable_osc = (math.sin(i * 1.8) + 1.0) * 0.5
        mouth_open = speech_val * (2.4 + 1.2 * syllable_osc)

        # Conversational hand & arm motion in pockets
        # Shifts subtly when speaking
        hand_shift = math.sin(i * 0.7) * 2.0 * (0.6 + 0.4 * speech_val)
        
        # Head nod & body breath
        head_nod = speech_val * 1.0
        breath_dy = math.sin(i / total_frames * 4 * math.pi) * 1.2

        frame = base_arr.copy()

        # 1. Hands in pockets motion
        # Left hand shift
        l_sy = np.clip(l_grid_y - l_weight * hand_shift, 0, h - 1).astype(int)
        l_sx = np.clip(l_grid_x - l_weight * (hand_shift * 0.4), 0, w - 1).astype(int)
        frame[ly0:ly1, lx0:lx1] = base_arr[l_sy, l_sx]

        # Right hand shift
        r_sy = np.clip(r_grid_y + r_weight * (hand_shift * 0.7), 0, h - 1).astype(int)
        r_sx = np.clip(r_grid_x - r_weight * (hand_shift * 0.3), 0, w - 1).astype(int)
        frame[ry0:ry1, rx0:rx1] = base_arr[r_sy, r_sx]

        # 2. Mouth speaking articulation
        if mouth_open > 0.15:
            dy_map = np.zeros_like(m_grid_y)
            # Lower lip & chin (y >= 147)
            lower_mask = m_grid_y >= 147
            decay = np.clip(1.0 - (m_grid_y[lower_mask] - 147) / 22.0, 0.0, 1.0)
            dy_map[lower_mask] = mouth_open * m_curve[lower_mask] * decay
            
            src_y = np.clip(m_grid_y - dy_map, 0, h - 1)
            y0 = np.floor(src_y).astype(int)
            y1 = np.clip(y0 + 1, 0, h - 1)
            wy = (src_y - y0)[:, :, np.newaxis]
            
            mouth_patch = base_arr[y0, m_grid_x.astype(int)] * (1 - wy) + base_arr[y1, m_grid_x.astype(int)] * wy
            
            # Oral cavity darkening
            if mouth_open > 0.9:
                for dy in range(1, int(round(mouth_open)) + 1):
                    sy = 147 + dy - my0
                    if 0 <= sy < (my1 - my0):
                        for sx in range(372 - 6 - mx0, 372 + 7 - mx0):
                            if 0 <= sx < (mx1 - mx0):
                                c = m_curve[0, sx]
                                if c > 0.2:
                                    cavity = np.array([55, 24, 24], dtype=np.float32)
                                    alpha = c * 0.85
                                    mouth_patch[sy, sx] = mouth_patch[sy, sx] * (1 - alpha) + cavity * alpha
                                    
            frame[my0:my1, mx0:mx1] = mouth_patch

        # 3. Whole body breath + subtle head nod
        pil_frame = Image.fromarray(np.uint8(np.clip(frame, 0, 255)))
        canvas = Image.new('RGB', (w, h), color=(255, 255, 255))
        canvas.paste(pil_frame, (0, int(round(breath_dy + head_nod * 0.4))))
        
        canvas.save(f"{temp_dir}/frame_{i:04d}.png")

    print("Frames rendered. Encoding MP4 and WebM with audio...")

    # Encode hero.mp4
    subprocess.run([
        FFMPEG_EXE, '-y',
        '-framerate', '24',
        '-i', f'{temp_dir}/frame_%04d.png',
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
        '-i', f'{temp_dir}/frame_%04d.png',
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

    for f in os.listdir(temp_dir):
        os.remove(os.path.join(temp_dir, f))
    os.rmdir(temp_dir)
    print("Standing character video completed!")

if __name__ == '__main__':
    base_img = build_pristine_standing_character()
    export_portrait_and_og(base_img)
    render_standing_talking_video(base_img)
