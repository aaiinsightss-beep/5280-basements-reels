# Sound design and delivery

Copied in from the general minimal-style sound recipe (2026-12-04) and narrowed to what Ad 2 used and the editor approved.

## 0. Ask first
When you send the edited video for review: "Will you do the SFX yourself, or should I?" If the editor does it, stop at the picture and offer the cue table.

You cannot hear audio. Say so and ask the editor to play the mix once.

## 1. Kit

Files live in `D:\minimal-work\sfx\` (set `SFX_DIR` to use another folder). They are licensed packs and are **not** in this repository. Music: the client folder's `Ad v2\Assets\Mixkit - Close Up - Michael Ramir C.mp3` (set `MUSIC` for another track).

| Key in `mix.py` | File | Used for | Level |
|---|---|---|---|
| `R` | Premium Riser.wav | 0:00, rises into the first keyword | 0 dB |
| `DM` | Deep, Mini, Whoosh (14).wav | opening zoom, cuts to b-roll, slide-in keywords, card / checklist land | −12 to −14 |
| `W` | Whoosh 1.wav | back to A-roll, into the cards / checklist | −11 to −12 |
| `B` | BackSpace.wav | a keyword rising in (not every caption) | −8 to −10 |
| `B2` | Granular, Button, Select (2).wav | a pill drawing on, a bar | −10 |
| `B6` | Granular, Button, Select (6).wav | **each card / row landing** | −10 to −11 |
| `G2`, `G13` | Glitch, Flicker, Text (2)/(13).wav | Difference flash, Difference blocks, final word | −11 to −12 |
| `IM` | ES_Big, Deep Impact, Sub 01.mp3 | Difference flash cut, final word | −9 to −12 |
| `SH` | Camera Shutter 2.wav | flash cut into A-roll | −11 |
| `BR` | ES_Bass, Sharp Detail Riser.wav | build into a bar keyword ("DONE") | −9 |
| `ER` | Error, Button, Message, Negative (7).wav | a negative line ("don't show up") | −12 |
| `SP` | 1 Granular, Transform, Move, Splash (2).wav | the giant keyword reveal | −11 |
| `UM`, `UI` | UI_Menu-On_01.wav, Ui button.wav | follow card pops in; Follow button tapped | −6, −9 |
| music | Mixkit "Close Up" | full length, 0.4 s fade-in, 1.3 s fade-out | −18.5 dB (~16 dB under the voice) |

## 2. Rules (Ad 2 review)

- **One sound per card or row, on the exact frame it lands.** Cards land in an even rhythm, so the sounds do too. No extra pops for dots or icons ("the sound design is so random on this animation").
- Checklist: one soft whoosh when the card lands, one button per row as its box fills.
- Keywords that rise get a soft tick; glitch sounds only on Difference flashes/blocks and the final word.
- Never two long whooshes within 1.5 s: make the second a mini whoosh.
- Plain lead words get nothing. Snap every cue to a frame.

## 3. Build

1. In the project folder, rewrite `CUES` in `mix.py` as `(time s, key, dB, what happens)` from this reel's events (cut times, keyword onsets, card landing frames from `Cards`/`Checklist`). The Ad 2 list (56 cues) is the worked example.
2. Review version: `python mix.py out\<name>_vN_picture.mp4 out\<name>_vN.mp4` (voice + music + SFX, limiter at −1 dB).
3. Final: `python stems.py "<Export folder>" "5280 Ad N" <frames>` writes `5280 Ad N - SFX.wav` and `5280 Ad N - Music.wav`: 48 kHz / 24-bit stereo, full length from 0:00, same cues and levels, no limiter.
4. Deliver with the voice-only picture (`render_final.ps1`). The editor lines the three up at 0:00, mixes and exports the client file.
