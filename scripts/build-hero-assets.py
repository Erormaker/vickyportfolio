import os
import sys
import math
import asyncio
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
import imageio
import imageio_ffmpeg
import subprocess

FFMPEG_EXE = imageio_ffmpeg.get_ffmpeg_exe()

def generate_portrait_and_og():
    print("Generating portrait-bust.webp and og.jpg...")
    # Load user photo
    photo_path = os.path.expanduser('~/Downloads/vicky_cortImage(2).jpeg')
    if not os.path.exists(photo_path):
        photo_path = 'extracted_p0_img0_1672x941.png'
    
    img = Image.open(photo_path).convert('RGB')
    w, h = img.size
    
    # Crop head-to-shirt for portrait-bust: target 480x600 (ratio 4:5)
    # The photo is already roughly square chest-up, let's crop centered slightly higher
    target_ratio = 480 / 600
    if w / h > target_ratio:
        # Wider than target
        crop_w = int(h * target_ratio)
        crop_h = h
        x1 = (w - crop_w) // 2
        y1 = 0
    else:
        # Taller than target
        crop_w = w
        crop_h = int(w / target_ratio)
        x1 = 0
        y1 = int((h - crop_h) * 0.15) # higher up for headshot
        if y1 + crop_h > h:
            y1 = h - crop_h

    crop_img = img.crop((x1, y1, x1 + crop_w, y1 + crop_h))
    portrait = crop_img.resize((480, 600), Image.Resampling.LANCZOS)
    portrait.save('public/portrait-bust.webp', 'WEBP', quality=90)
    print("Saved public/portrait-bust.webp (480x600)")

    # OG Image 1200x630
    og = Image.new('RGB', (1200, 630), color='#f4f2ee')
    draw = ImageDraw.Draw(og)
    # Paste portrait on the right
    p_og = portrait.resize((360, 450), Image.Resampling.LANCZOS)
    og.paste(p_og, (750, 90))
    og.save('public/og.jpg', 'JPEG', quality=88)
    print("Saved public/og.jpg (1200x630)")

async def generate_speech():
    print("Generating speech audio...")
    import edge_tts
    script = "Hi, I'm Vignesh. I'm a Java full-stack developer. I build responsive web applications, interactive websites, and Spring Boot backends."
    # Use en-IN male neural voice
    communicate = edge_tts.Communicate(script, "en-IN-PrabhatNeural")
    await communicate.save("speech.mp3")
    print("Saved speech.mp3")

def create_hero_videos():
    print("Building hero videos...")
    char_path = 'extracted_p0_img0_1672x941.png'
    if not os.path.exists(char_path):
        raise FileNotFoundError(f"{char_path} not found")
    
    char_img = Image.open(char_path).convert('RGB')
    cw, ch = char_img.size
    
    # Desired aspect ratio: 768 / 960 (ratio = 0.8)
    # The character is centered in 1672x941.
    # To fit head-to-toe in a 768x960 vertical frame:
    # Notice the character's height spans from y ≈ 50 to y ≈ 920, and x is around 836 (center).
    # In 1672x941, the height is 941. If vertical target is 960 tall, target width = 960 * 0.8 = 768.
    # Let's crop from 1672 around center 836:
    crop_w = int(ch * (768 / 960)) # 941 * 0.8 = 752.8 -> 753
    x_center = cw // 2 # 836
    x1 = x_center - crop_w // 2
    x2 = x1 + crop_w
    y1 = 0
    y2 = ch
    
    cropped = char_img.crop((x1, y1, x2, y2))
    base_frame = cropped.resize((768, 960), Image.Resampling.LANCZOS)
    
    # Whiten background slightly: background is already near white (RGB ~253, 253, 253)
    # Ensure pixels > 245 become pure (255, 255, 255)
    np_base = np.array(base_frame, dtype=np.float32)
    mask = (np_base[:, :, 0] > 242) & (np_base[:, :, 1] > 242) & (np_base[:, :, 2] > 242)
    np_base[mask] = 255.0
    base_clean = Image.fromarray(np.uint8(np_base))
    
    # Generate 10 seconds of 24fps frames (240 frames)
    # Subtle breathing motion: scale character or shift slightly
    fps = 24
    total_frames = 240
    temp_frames_dir = 'temp_frames'
    os.makedirs(temp_frames_dir, exist_ok=True)
    
    print(f"Rendering {total_frames} animated video frames...")
    for i in range(total_frames):
        t = i / total_frames # 0 to 1
        # Smooth cyclic motion (breathes in and out twice over 10 seconds)
        cycle = math.sin(t * 2 * math.pi * 2)
        dy = int(round(cycle * 2.0))
        
        # Slight chest breath expansion
        frame = Image.new('RGB', (768, 960), color=(255, 255, 255))
        frame.paste(base_clean, (0, dy))
        
        frame.save(f"{temp_frames_dir}/frame_{i:04d}.png")
        
    print("Frames rendered. Encoding video with audio...")
    
    # Create seamless audio with padding / loop to 10 seconds
    # First convert speech.mp3 into 10s audio with ffmpeg
    subprocess.run([
        FFMPEG_EXE, '-y',
        '-i', 'speech.mp3',
        '-af', 'apad=whole_dur=10',
        '-t', '10',
        'temp_audio.wav'
    ], check=True)
    
    # Encode hero.mp4
    # H.264 yuv420p, CRF 24, AAC 96k, +faststart
    subprocess.run([
        FFMPEG_EXE, '-y',
        '-framerate', '24',
        '-i', f'{temp_frames_dir}/frame_%04d.png',
        '-i', 'temp_audio.wav',
        '-c:v', 'libx264',
        '-pix_fmt', 'yuv420p',
        '-crf', '24',
        '-preset', 'slow',
        '-c:a', 'aac',
        '-b:a', '96k',
        '-movflags', '+faststart',
        '-shortest',
        'public/hero/hero.mp4'
    ], check=True)
    print("Saved public/hero/hero.mp4")
    
    # Encode hero.webm
    # VP9 video (CRF 36) with Opus audio at 80 kbps
    subprocess.run([
        FFMPEG_EXE, '-y',
        '-framerate', '24',
        '-i', f'{temp_frames_dir}/frame_%04d.png',
        '-i', 'temp_audio.wav',
        '-c:v', 'libvpx-vp9',
        '-crf', '36',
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
    if os.path.exists('temp_audio.wav'): os.remove('temp_audio.wav')
    if os.path.exists('speech.mp3'): os.remove('speech.mp3')
    print("Cleaned up temp files. Pipeline complete!")

if __name__ == '__main__':
    generate_portrait_and_og()
    asyncio.run(generate_speech())
    create_hero_videos()
