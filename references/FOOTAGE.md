# Footage and the cut

## 1. Sources (`E:\Noel chodna 3\`)

| Folder | What | Notes |
|---|---|---|
| `FOOTAGE\C0011–C0017.MP4` | A-roll: Raul talking to camera, 3840×2160 | C0017 = best full take; C0016 has "transformations" (plural); C0015 = backup |
| `BROLL\FX3_BROLL.mp4` | almost all b-roll: one 6132 s file of many shots, 23.976 fps | catalogued shot by shot |
| `TRUCK BROLL\C0106–C0116.MP4` | the 5280 truck, 59.94 fps | |
| `iPhone\`, `tesi\` | **ignore**: a different piece and a different client | |

In a 1080×1920 sequence, 88.89 % scale fills the frame.

## 2. The saved analysis — reuse, never redo

`E:\Noel chodna 3\_analysis\`: start with its `README.md`, then `BROLL_CATALOG.md` (what every FX3 segment shows, source times, motion score). `data\` holds the keyframe index of every clip, Whisper word timings for every A-roll take, the Ad 2 shot plan and picks; `sheets\` the contact sheets; `scripts\` the tools (fix their paths to `data\` before running). Update the catalog's "already used" list after each reel, so the next reel picks fresh shots.

Motion score: under 7 = still (avoid), 8–20 = good, over 26 = whip or shake. `scripts\pick.py` finds the smoothest moving window inside a segment.

## 3. Building the cut

1. **Reference = the Frame.io screen recording only.** Never read placements from an older Premiere project's sequences (the old Ad 2 project had wrong cuts and b-roll).
2. The recording has no audio, so match A-roll takes by body/hands frame matching plus the Whisper transcripts; match b-roll against the keyframe index.
3. Build a new sequence in the open project through the Premiere MCP bridge. First pass: A-roll + b-roll + dialogue only. No graphics, cards or captions until asked.
4. The editor reviews the b-roll on the review page. Rules from the Ad 2 b-roll review:
   - b-roll on every beat they mark;
   - a long line gets a **set** of short shots (6–7 on a 2 s line), never one long shot;
   - no still or stiff shots: choose windows with movement;
   - do not cut back to the face mid-thought where b-roll was asked for;
   - Raul-on-site segments read as A-roll: avoid them as b-roll.
5. The editor tightens the edit and adds a full-length adjustment layer and Lumetri adjustment layers over the b-roll, then exports. That export is `public\video.mp4`.

## 4. Premiere bridge quirks

- Bin items show a "✔ " prefix: find items by `getMediaPath()`, not by name.
- `trackItem.end = Time` and `trackItem.start = Time` both work; use them to close one-frame gaps after `overwriteClip`.
- `overwriteClip` of an FX3 or truck clip also lays its audio on A2/A3: remove it.
- A "." in a sequence name truncates it. A backslash inside a regex in ExtendScript is a SyntaxError.
- Clone a sequence with `seq.clone()`, then rename the newest sequence whose name starts with the source name.
- Never change the editor's own sequences: clone, then edit the clone.
