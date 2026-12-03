import subprocess, sys, json
# usage: reel.py out.mp4 dur img1 img2 ...
out, dur, imgs = sys.argv[1], float(sys.argv[2]), sys.argv[3:]
fps, T = 30, 0.6
args = []
for im in imgs:
    args += ['-loop', '1', '-t', str(dur), '-i', im]
fl = []
n = int(dur * fps)
for i in range(len(imgs)):
    z = 'min(zoom+0.0009,1.12)' if i % 2 == 0 else 'if(eq(on,0),1.12,max(zoom-0.0009,1))'
    fl.append(f"[{i}:v]scale=1188:2112,zoompan=z='{z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s=1080x1920:fps={fps},format=yuv420p,setsar=1[v{i}]")
prev = 'v0'; off = 0
for i in range(1, len(imgs)):
    off += dur - T
    fl.append(f"[{prev}][v{i}]xfade=transition={'fade' if i%2 else 'smoothleft'}:duration={T}:offset={off:.2f}[x{i}]")
    prev = f'x{i}'
total = dur * len(imgs) - T * (len(imgs) - 1)
cmd = ['ffmpeg', '-y', '-loglevel', 'error', *args, '-f', 'lavfi', '-t', f'{total:.2f}', '-i', 'anullsrc=r=44100:cl=stereo',
       '-filter_complex', ';'.join(fl), '-map', f'[{prev}]', '-map', f'{len(imgs)}:a', '-c:v', 'libx264', '-preset', 'medium', '-crf', '21',
       '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-shortest', '-movflags', '+faststart', '-r', str(fps), out]
subprocess.run(cmd, check=True)
print(out, round(total, 1), 's')
