# Final audio stems: SFX-only and music-only WAVs (48 kHz / 24-bit stereo), full video length from 0:00, same cues and
# levels as the approved mix (mix.py in the project folder), no limiter. Drop both at 0:00 under the voice-only video.
# usage (from the project folder): python stems.py <out dir> "<Reel name>" <frames>
import importlib.util, subprocess, sys

spec = importlib.util.spec_from_file_location('mix', 'mix.py')
mix = importlib.util.module_from_spec(spec); spec.loader.exec_module(mix)
out, REEL = sys.argv[1], sys.argv[2]
DUR = int(sys.argv[3]) / 30

def run(inputs, fc, path):
    args = ['ffmpeg', '-v', 'error', '-y']
    for i in inputs: args += ['-i', i]
    args += ['-filter_complex', fc, '-map', '[a]', '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s24le', '-t', f'{DUR:.4f}', path]
    subprocess.run(args, check=True)

# music bed
run([mix.MUSIC], f'[0:a]atrim=0:{DUR:.4f},volume={mix.MUSIC_DB}dB,afade=t=in:d=0.4,afade=t=out:st={DUR - 1.3:.4f}:d=1.3,apad=whole_dur={DUR:.4f}[a]', f'{out}/{REEL} - Music.wav')

# sound effects
ins, fc = [], []
for n, (t, k, db, _) in enumerate(mix.CUES):
    ins.append(mix.SFX + mix.K[k])
    ms = int(round(round(t * 30) / 30 * 1000))
    fc.append(f'[{n}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={db}dB,adelay={ms}|{ms}[s{n}]')
fc.append(''.join(f'[s{n}]' for n in range(len(mix.CUES))) + f'amix=inputs={len(mix.CUES)}:normalize=0:duration=longest,atrim=0:{DUR:.4f},afade=t=out:st={DUR - 0.25:.4f}:d=0.25,apad=whole_dur={DUR:.4f}[a]')
run(ins, ';'.join(fc), f'{out}/{REEL} - SFX.wav')
print(len(mix.CUES), 'sfx cues')
