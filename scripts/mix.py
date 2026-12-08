# Sound design for a 5280 reel: SFX cues + music bed mixed onto the picture render's voice (references/SOUND.md).
# Copy into the project as mix.py and rewrite CUES from the reel's own events. The Ad 2 cue list (approved) is the example.
# usage: python mix.py <picture.mp4> <out.mp4>     env: SFX_DIR (sound kit folder), MUSIC (music bed file)
import os, subprocess, sys

SFX = os.path.join(os.environ.get('SFX_DIR', 'D:/minimal-work/sfx'), '')
MUSIC = os.environ.get('MUSIC', 'E:/Noel chodna 3/Ad v2/Assets/Mixkit - Close Up - Michael Ramir C.mp3')
K = {
    'R': 'Premium Riser.wav', 'W': 'Whoosh 1.wav', 'DM': 'Deep, Mini, Whoosh (14).wav',
    'SP': '1 Granular, Transform, Move, Splash (2).wav', 'B': 'BackSpace.wav',
    'B2': 'Granular, Button, Select   (2).wav', 'B6': 'Granular, Button, Select   (6).wav',
    'G2': 'Glitch, Flicker, Text  (2).wav', 'G11': 'Glitch, Flicker, Text  (11).wav', 'G12': 'Glitch, Flicker, Text  (12).wav',
    'G13': 'Glitch, Flicker, Text  (13).wav', 'G14': 'Glitch, Flicker, Text  (14).wav', 'G33': 'Glitch, Flicker, Text  (33).wav',
    'IM': 'ES_Big, Deep Impact, Sub 01 - Epidemic Sound.mp3', 'SH': 'Camera Shutter 2.wav',
    'ER': 'Error, Button, Message, Negative (7).wav', 'BR': 'ES_Bass, Sharp Detail Riser - Epidemic Sound.wav',
    'UI': 'Ui button.wav', 'UM': 'UI_Menu-On_01.wav',
}
# (time s, sound, dB, what happens on screen)
CUES = [
    (0.00, 'R', 0, 'video starts, riser into the first hero'),
    (0.00, 'DM', -12, 'opening zoom out'),
    (0.20, 'B', -9, '"red flag" rises in'),
    (0.93, 'B', -8, '"homeowners" slides up'),
    (2.62, 'DM', -12, '"basement contractor" slides in from the right'),
    (3.87, 'G13', -11, 'Difference flash cut to b-roll'),
    (3.93, 'IM', -9, 'Difference flash cut to b-roll'),
    (4.86, 'B2', -10, '"price" pill draws on'),
    (5.88, 'B', -10, '"it\'s whether they actually" line'),
    (6.55, 'B6', -10, 'SHOW UP bar draws on'),
    (7.05, 'W', -12, 'cut back to A-roll + zoom'),
    (7.85, 'B', -8, '"Denver Metro"'),
    (8.85, 'DM', -13, 'cut to b-roll'),
    (9.62, 'B', -8, '"work done"'),
    (11.62, 'B', -8, '"frustrating" rises in'),
    (13.05, 'ER', -12, '"don\'t show up" (negative)'),
    (14.60, 'DM', -12, '"torn apart" slides in'),
    (16.05, 'B', -8, '"everywhere"'),
    (16.45, 'BR', -9, 'bass riser into DONE'),
    (17.40, 'B2', -10, 'DONE bar draws on'),
    (17.80, 'SH', -11, 'Difference flash cut to A-roll'),
    (17.90, 'G2', -12, 'Difference flash cut to A-roll'),
    (18.38, 'B', -8, '"we do things" rises in'),
    (19.20, 'DM', -13, 'cut to b-roll'),
    (19.56, 'B', -8, '"dedicated crews"'),
    (22.36, 'B', -8, '"projects moving"'),
    (23.84, 'B2', -10, '"next" pill'),
    (24.15, 'W', -11, 'blur re-entry to A-roll'),
    (25.08, 'G2', -11, 'Difference blocks + "dead time" flicker'),
    (26.60, 'B', -8, '"entire project"'),
    (27.00, 'W', -11, 'into the icon cards'),
    (27.367, 'B6', -11, 'Design card lands'),
    (27.733, 'B6', -11, 'Rough-ins card lands'),
    (28.1, 'B6', -11, 'Drywall card lands'),
    (28.467, 'B6', -11, 'Paint card lands'),
    (29.50, 'DM', -12, 'back to A-roll'),
    (29.98, 'B', -8, '"finishing touches"'),
    (30.90, 'DM', -13, 'cut to b-roll'),
    (31.83, 'B', -8, '"delays"'),
    (34.45, 'B2', -10, '"moving" pill'),
    (35.85, 'SP', -11, 'giant "normal" reveal'),
    (37.25, 'W', -12, 'back to A-roll'),
    (38.04, 'B', -8, '"shouldn\'t"'),
    (39.05, 'DM', -12, '"construction zone" slides in'),
    (40.36, 'B', -8, '"longer"'),
    (41.40, 'W', -11, 'into the checklist'),
    (41.633, 'DM', -14, 'checklist card lands'),
    (42.6, 'B6', -10, 'row 1 lands + box fills'),
    (44.0, 'B6', -10, 'row 2 lands + box fills'),
    (45.467, 'B6', -10, 'row 3 lands + box fills'),
    (46.20, 'W', -11, 'blur re-entry to A-roll'),
    (46.50, 'UM', -6, 'follow card pops in'),
    (47.60, 'UI', -9, 'Follow button tapped'),
    (47.70, 'B', -9, '"transformations" rises in'),
    (48.70, 'B', -8, '"helpful tips"'),
    (49.95, 'G13', -11, 'final word "how we work"'),
    (50.00, 'IM', -12, 'final word "how we work"'),
]
MUSIC_DB = -18.5  # track mean -17.7 dB -> about -36 dB, ~16 dB under the voice (-20.3 dB mean)

def main(pic, out):
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', pic], capture_output=True, text=True).stdout)
    args = ['ffmpeg', '-v', 'error', '-y', '-i', pic, '-i', MUSIC]
    for _, k, _, _ in CUES:
        assert os.path.exists(SFX + K[k]), K[k]
        args += ['-i', SFX + K[k]]
    fo = dur - 1.3
    fc = [f'[1:a]atrim=0:{dur:.3f},volume={MUSIC_DB}dB,afade=t=in:d=0.4,afade=t=out:st={fo:.3f}:d=1.3[m]']
    for n, (t, k, db, _) in enumerate(CUES):
        ms = int(round(round(t * 30) / 30 * 1000))  # snapped to a frame
        fc.append(f'[{n + 2}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={db}dB,adelay={ms}|{ms}[s{n}]')
    ins = '[0:a][m]' + ''.join(f'[s{n}]' for n in range(len(CUES)))
    fc.append(f'{ins}amix=inputs={len(CUES) + 2}:normalize=0:duration=first,afade=t=out:st={dur - 0.25:.3f}:d=0.25,alimiter=limit=0.89[a]')
    args += ['-filter_complex', ';'.join(fc), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', out]
    subprocess.run(args, check=True)

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
