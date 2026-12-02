import os
import math
import numpy as np
import wave
from PIL import Image, ImageDraw, ImageFilter
import imageio_ffmpeg
import subprocess

FFMPEG_EXE = imageio_ffmpeg.get_ffmpeg_exe()

def load_audio_envelope(wav_path, total_frames=240, fps=24):
    with wave.open(wav_path, 'rb') as wf:
        framerate = wf.getframerate()
        nframes = wf.getnframes()
        raw = wf.readframes(nframes)
        samples = np.frombuffer(raw, dtype=np.int16).astype(np.float32)

    samples_per_frame = framerate // fps
    raw_energies = []
    for i in range(total_frames):
        start = i * samples_per_frame
        end = min(len(samples), (i + 1) * samples_per_frame)
        chunk = samples[start:end]
        rms = np.sqrt(np.mean(chunk**2)) if len(chunk) > 0 else 0
        raw_energies.append(rms)

    raw_energies = np.array(raw_energies)
    max_e = raw_energies.max()
    norm = raw_energies / (max_e + 1e-6)

    # Smooth with 3-frame moving window for natural articulation
    smoothed = np.zeros_like(norm)
    for i in range(total_frames):
        window = norm[max(0, i-1) : min(total_frames, i+2)]
        smoothed[i] = np.mean(window)

    return smoothed

def generate_animated_frames():
    print("Loading base character image and speech audio...")
    base_img = Image.open('cleaned_standing_base.png').convert('RGB')
    base_arr = np.array(base_img, dtype=np.float32)
    h, w, _ = base_arr.shape

    wav_path = 'speech_10s.wav'
    fps = 24
    total_frames = 240
    energies = load_audio_envelope(wav_path, total_frames, fps)

    os.makedirs('temp_anim_frames', exist_ok=True)
    frames_list = []

    print(f"Generating {total_frames} animated frames with speech-synchronized mouth & hands...")

    for i in range(total_frames):
        t = i / fps
        energy = energies[i]
        frame = base_arr.copy()

        # 1. Natural Breathing & Torso Sway (3.3s cycle)
        breath = np.sin(2 * np.pi * t / 3.3)
        torso_dy = int(1.5 * breath)

        # 2. Subtle Head Nodding (tied to speech cadence)
        head_nod = 2.0 * np.sin(t * 2.5) * (0.2 + 0.8 * energy)

        # 3. Arm and Hand Movement in Pockets
        # As speaking, arms gesture outward/inward and up/down
        arm_phase = t * 2.0
        dx_left = -9.0 * np.sin(arm_phase) * (0.35 + 0.65 * energy)
        dy_left = -6.0 * np.cos(arm_phase * 1.1) * (0.35 + 0.65 * energy) + torso_dy

        dx_right = 8.0 * np.cos(arm_phase * 0.9) * (0.35 + 0.65 * energy)
        dy_right = -5.0 * np.sin(arm_phase * 1.2) * (0.35 + 0.65 * energy) + torso_dy

        # Apply Left Arm / Hand warp: x in [240, 325], y in [300, 495]
        patch_l = base_arr[300:495, 240:325].copy()
        im_patch_l = Image.fromarray(np.uint8(patch_l))
        shifted_l = im_patch_l.transform(
            im_patch_l.size,
            Image.Transform.AFFINE,
            (1, 0, -dx_left, 0, 1, -dy_left),
            resample=Image.Resampling.BILINEAR
        )
        arr_shifted_l = np.array(shifted_l, dtype=np.float32)

        # Smooth boundary blend
        mask_l = np.ones((195, 85), dtype=np.float32)
        mask_l[:15, :] *= np.linspace(0, 1, 15)[:, None]
        mask_l[-15:, :] *= np.linspace(1, 0, 15)[:, None]
        mask_l[:, :10] *= np.linspace(0, 1, 10)[None, :]
        mask_l[:, -10:] *= np.linspace(1, 0, 10)[None, :]
        frame[300:495, 240:325] = frame[300:495, 240:325] * (1 - mask_l[:, :, None]) + arr_shifted_l * mask_l[:, :, None]

        # Apply Right Arm / Hand warp (with smartwatch): x in [465, 545], y in [300, 495]
        patch_r = base_arr[300:495, 465:545].copy()
        im_patch_r = Image.fromarray(np.uint8(patch_r))
        shifted_r = im_patch_r.transform(
            im_patch_r.size,
            Image.Transform.AFFINE,
            (1, 0, -dx_right, 0, 1, -dy_right),
            resample=Image.Resampling.BILINEAR
        )
        arr_shifted_r = np.array(shifted_r, dtype=np.float32)

        mask_r = np.ones((195, 80), dtype=np.float32)
        mask_r[:15, :] *= np.linspace(0, 1, 15)[:, None]
        mask_r[-15:, :] *= np.linspace(1, 0, 15)[:, None]
        mask_r[:, :10] *= np.linspace(0, 1, 10)[None, :]
        mask_r[:, -10:] *= np.linspace(1, 0, 10)[None, :]
        frame[300:495, 465:545] = frame[300:495, 465:545] * (1 - mask_r[:, :, None]) + arr_shifted_r * mask_r[:, :, None]

        # 4. Mouth Articulation (Lip-Syncing)
        if energy > 0.04:
            jaw_drop = int(13.0 * energy)
            cx, cy = 384, int(174 + head_nod)
            rx = int(16 + 5.0 * energy)
            ry = max(2, int(8.0 * energy))

            # Chin warp downward
            chin_region = frame[175:215, 350:418].copy()
            for y_rel in range(chin_region.shape[0]-1, -1, -1):
                weight = np.exp(-((y_rel - 10)**2) / (2 * 14**2))
                shift = int(jaw_drop * weight)
                y_target = min(chin_region.shape[0]-1, y_rel + shift)
                if y_target != y_rel:
                    chin_region[y_target] = frame[175 + y_rel, 350:418]
            frame[175:215, 350:418] = chin_region

            # Render oral cavity
            im_frame = Image.fromarray(np.uint8(frame))
            draw = ImageDraw.Draw(im_frame)
            draw.ellipse([cx - rx, cy - ry//2, cx + rx, cy + ry + ry//2], fill=(42, 18, 16))
            if ry >= 4:
                draw.arc([cx - rx + 3, cy - ry//2 + 1, cx + rx - 3, cy + 2], start=0, end=180, fill=(235, 228, 222), width=2)
            draw.arc([cx - rx, cy + ry//2, cx + rx, cy + ry + 2], start=180, end=360, fill=(130, 68, 52), width=1)
            frame = np.array(im_frame, dtype=np.float32)

        # 5. Natural Blinking (Frames 58..62 and 162..166)
        if 58 <= i <= 61 or 162 <= i <= 165:
            blink_prog = 1.0 - abs(i - (59.5 if i < 100 else 163.5)) / 2.0
            blink_prog = max(0.0, min(1.0, blink_prog))
            # Eyelid shading over glasses eye center: y in [98, 112], x in [345, 420]
            eye_y1 = int(98 + head_nod)
            eye_y2 = int(112 + head_nod)
            eyelid_h = int((eye_y2 - eye_y1) * blink_prog)
            if eyelid_h > 0:
                frame[eye_y1:eye_y1+eyelid_h, 345:378] = frame[eye_y1:eye_y1+eyelid_h, 345:378] * 0.4 + np.array([170, 105, 80]) * 0.6
                frame[eye_y1:eye_y1+eyelid_h, 390:422] = frame[eye_y1:eye_y1+eyelid_h, 390:422] * 0.4 + np.array([170, 105, 80]) * 0.6

        # 6. Guaranteed Pure White Background Outside Character
        frame[:, :240] = 255.0
        frame[:, 540:] = 255.0
        frame[:24, :] = 255.0
        frame[946:, :] = 255.0

        frames_list.append(frame)

    # 7. Seamless Loop Cross-fade (last 12 frames into first 12 frames)
    fade_len = 12
    for k in range(fade_len):
        alpha = 0.5 * (1.0 - np.cos(np.pi * (k + 0.5) / fade_len))
        # Blend frame[k] with frame[total_frames - fade_len + k]
        blended = frames_list[total_frames - fade_len + k] * (1.0 - alpha) + frames_list[k] * alpha
        frames_list[k] = blended

    # Save frames to disk
    for idx, f in enumerate(frames_list):
        out_p = f'temp_anim_frames/frame_{idx:04d}.png'
        Image.fromarray(np.uint8(f)).save(out_p)

    print(f"All {total_frames} frames rendered.")

def encode_videos():
    print("Encoding public/hero/hero.mp4 and public/hero/hero.webm...")
    os.makedirs('public/hero', exist_ok=True)

    wav_in = 'speech_10s.wav'

    # 1. MP4 (H.264 + AAC) with +faststart
    cmd_mp4 = [
        FFMPEG_EXE, '-y',
        '-framerate', '24',
        '-i', 'temp_anim_frames/frame_%04d.png',
        '-i', wav_in,
        '-c:v', 'libx264',
        '-pix_fmt', 'yuv420p',
        '-crf', '23',
        '-preset', 'slow',
        '-c:a', 'aac',
        '-b:a', '96k',
        '-movflags', '+faststart',
        '-shortest',
        'public/hero/hero.mp4'
    ]
    subprocess.run(cmd_mp4, check=True)
    print("Exported public/hero/hero.mp4 (H.264/AAC)")

    # 2. WEBM (VP9 + Opus)
    cmd_webm = [
        FFMPEG_EXE, '-y',
        '-framerate', '24',
        '-i', 'temp_anim_frames/frame_%04d.png',
        '-i', wav_in,
        '-c:v', 'libvpx-vp9',
        '-crf', '32',
        '-b:v', '0',
        '-c:a', 'libopus',
        '-b:a', '80k',
        '-shortest',
        'public/hero/hero.webm'
    ]
    subprocess.run(cmd_webm, check=True)
    print("Exported public/hero/hero.webm (VP9/Opus)")

def export_cutout_and_assets():
    print("Generating transparent cutout and portrait...")
    # Generate clean transparent cutout from cleaned_standing_base.png
    base = Image.open('cleaned_standing_base.png').convert('RGB')
    arr = np.array(base)
    h, w, _ = arr.shape

    # Alpha mask:
    # Any pixel with R=G=B=255 is transparent (alpha = 0)
    # Character pixels have alpha = 255
    alpha = np.ones((h, w), dtype=np.uint8) * 255

    # Pure background regions
    bg_cond = (arr[:, :, 0] > 250) & (arr[:, :, 1] > 250) & (arr[:, :, 2] > 250)
    # Outside character columns
    alpha[:, :240] = 0
    alpha[:, 535:] = 0
    alpha[:25, :] = 0
    alpha[945:, :] = 0

    # Whiten edges
    alpha[(bg_cond) & ((np.arange(h)[:, None] < 210) | (np.arange(h)[:, None] > 460))] = 0
    alpha[(bg_cond) & (np.arange(w)[None, :] < 275)] = 0
    alpha[(bg_cond) & (np.arange(w)[None, :] > 505)] = 0

    rgba = np.dstack([arr, alpha])
    cutout = Image.fromarray(rgba, mode='RGBA')
    cutout.save('public/hero/standing_cutout.png', 'PNG')
    print("Saved public/hero/standing_cutout.png (Transparent RGBA)")

    # Portrait crop for ID card
    # Head and shoulders in 480x600 ratio
    head_crop = base.crop((280, 25, 488, 285)) # 208 x 260 (ratio 0.8)
    portrait = head_crop.resize((480, 600), Image.Resampling.LANCZOS)
    portrait.save('public/portrait-bust.webp', 'WEBP', quality=92)
    print("Saved public/portrait-bust.webp")

    # OG Image
    og = Image.new('RGB', (1200, 630), color='#f4f2ee')
    p_og = portrait.resize((360, 450), Image.Resampling.LANCZOS)
    og.paste(p_og, (760, 90))
    og.save('public/og.jpg', 'JPEG', quality=90)
    print("Saved public/og.jpg")

if __name__ == '__main__':
    generate_animated_frames()
    encode_videos()
    export_cutout_and_assets()
    print("Pipeline complete!")
