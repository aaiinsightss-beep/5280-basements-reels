# From v1 to the delivered Ad 2

5280 Ad 2 (51.3 s) went through a b-roll review on the Premiere cut and five overlay versions before the client file `5280 AD 2 v2.mp4` (2026-12-08). This file is the evidence behind every rule in `SKILL.md` and `STYLE.md`.

## 1. v1 next to the delivered version

| | v1 (first overlay, general "premium minimal" style) | Delivered |
|---|---|---|
| Keyword colour | soft generic yellow-gold | the client's champagne `#E8C38B` with navy `#233D48` on shapes |
| Caption size | thin lines 50 px, keywords about 25 % smaller than delivered | thin lines 59–76 px, keywords 108–230 px |
| A-roll caption place | low on the chest, guessed per group | on the shirt logo: lead y≈1070, keyword (540, 1135), trailing line right-anchored y≈1225 |
| B-roll caption place | same chest height as A-roll | centred block around y 960 |
| Who laid captions out | Claude | the editor, in the Caption Layout Editor; built 1:1 from the JSON |
| Legibility | no shadow; small white text vanished on bright rooms | two-layer dark shadow on every text + soft scrim behind b-roll captions |
| Name tag | "Raul / 5280 Basements" lower third | none |
| Opening | blur-in only | fast zoom-out 1.22 → 1.0 landing with the blur |
| Caption timing | captions could start a few frames off a cut | every caption edge within 0.3 s of a cut snaps onto it |
| Keyword entrance | per-letter flicker, then a swap to a static copy | one element per text; words rise out of blur on the measured curve |
| "The entire project" list | frosted checklist card with an index ("03 / 04") | 2 × 2 dark-glass icon cards, spoken card turns gold |
| "If you're looking to" list | frosted card, all rows at once | dark-glass card growing a row per spoken item, box fills + ticks |
| Emphasis lines | plain caps line ("FROM ONE STAGE") | caps lines with a champagne pill keyword; `! SHOW UP !` / `! DONE !` bars |
| B-roll under graphics | dimmed and blurred | untouched |
| Follow call-to-action | a "FOLLOW US" pill | the client's own follow overlay, held on "Following" to the end |
| Sound | mixed into the video | separate SFX + music stems under a voice-only video; the editor mixes |

## 2. Every note, by round

### B-roll review on the Premiere cut (12 notes)
| Note | Rule it became |
|---|---|
| "one broll here" ×7 at chosen beats | b-roll lands on the beats the editor marks; one shot per mark |
| "add a set of 6–7 brolls here" (8.97 s) / "one broll for too long, add a set" (19.5 s) | long lines get a fast set of short shots, never one long shot |
| "this is still, replace with a part where there is a bit movement" | no still shots: pick windows with motion 8–20 (`_analysis/scripts/pick.py`) |
| "add broll, do not shift to face, looks abrupt" | don't cut back to the face mid-thought; start the b-roll where marked |

### v1 → v2 (16 notes, Xtrox)
| # | Note | Change |
|---|---|---|
| 1 | add a zoom out at the first | opening 1.22 → 1.0 zoom-out with motion blur |
| 2 | text so small; small lines too small; A-roll captions higher (red box) | thin lines 50 → 62 px, keywords +25 %, A-roll captions centred in the marked box (y≈1135) |
| 3 | use their brand colour (Instagram link) | champagne `#E8C38B` + slate navy `#233D48` from the logo and website |
| 4 | remove the name tag lower third | removed (and never used again) |
| 5 | captions dead centre whenever there is b-roll | b-roll captions centred (later refined by the editor's own layout) |
| 6 | "show up" text design not good | thin line + `! SHOW UP !` on a champagne bar |
| 7, 16 | captions must sit on cuts, never 2–4 frames off | snap any caption edge within 0.3 s onto the cut; first words on the cut frame |
| 8, 9 | text not visible; white text so small; add a soft premium shadow (all over the video) | two-layer dark shadow on all text, scrim behind b-roll captions, bigger white lines |
| 10 | don't like this concept, do something like this (picture) with smooth animation | icon-card row copied from the editor's picture |
| 11 | didn't like this design ("normal") | rebuilt as a giant keyword |
| 12 | checklist animation stiff | long eased moves, gliding highlight, no weight/position jumps |
| 13 | use the follow overlay file | the client's `.mov` from the "follow us" cut |
| 15 | follow animation should last till the end | play it, then hold its last "Following" state |

### v2 → v3 (24 notes, Vibemotion) — the editor took over the caption layout
| # | Note | Change |
|---|---|---|
| 1 | zoom out faster as the blur goes out | 16 f fast-then-slow zoom landing with the blur |
| 2, 10 | tracking and effect change abruptly in one frame (in multiple areas) | cause: flicker swapped to a second copy of the word. Now one element per text, rising in |
| 3, 4, 7–9, 11–13, 15, 16, 18, 24 | "have X here" / "increase the white text and place it here" | the editor laid every caption out in the **Caption Layout Editor**; built 1:1 from the JSON |
| 5, 6, 21 | white text cramped into the main word (never do this) | the editor's layout sets spacing; words land in place, nothing slides into the keyword |
| 6, 20 | "it is" / "have to" come and go too fast to settle | nothing arrives later than 0.8 s before its caption ends |
| 14 | 4th box cut off mid-animation; abrupt and cheap; use the approved animation principles | cards born from a dot, spring open, all rested before the cut (motion copied into MOTION.md) |
| 17, 19 | remove the navy line; "as soon as possible" as a bold centred block, animation only | done |
| 22 | checklist animation bad, design looks like generic AI output | rebuilt on the same motion rules |
| 23 | show graphics without blurring or darkening the b-roll | dimming and backdrop blur removed |

### v3 → v4 (4 notes)
| # | Note | Change |
|---|---|---|
| 1 | "work done" text cramped | `declutter.py` moved white lines clear of the keywords — **across the whole video, not just the flagged caption** (see v4 → v5) |
| 2 | sound design on the cards is random | one sound per card on the exact landing frame; cards land in an even rhythm |
| 3 | cards: previous design was better, animation still not good | back to the dark-glass design; new motion: soft spring, no blur, spoken card gold + 4 % |
| 4 | checklist: previous design was better, animation still not good | back to the dark-glass design; card grows a row per spoken item |

### v4 → v5
- Note on f321 only (a cramped caption). Claude had re-spaced 29 captions across the video in v4; the editor: *"I just told you to fix the design at f321, why did you change text design all over the video."* → the editor's layout was restored and **only group 7 (f321)** was re-spaced. Rule §3.1: fix only what is flagged; list look-alikes and ask.
- The 2.4 s "entire project" moment was too short for drawn-on icons → static icons; three designs (grid / chips / row) rendered side by side; the editor picked **grid**.

### Delivery
- Picture rendered at crf 12 in 400-frame chunks, voice from the export; SFX and music as 48 kHz / 24-bit WAV stems from 0:00 (same cues and levels as the approved mix, no limiter).
- The editor mixed the stems and exported `5280 AD 2 v1.mp4` and then `5280 AD 2 v2.mp4` for the client; the picture is the v5 render.

## 3. Where the copied parts came from

| Copied into this skill | From | Why |
|---|---|---|
| `references/MOTION.md` text rise, springs, births, highlights | the editor's approved motion study (podcast-clip work, notes 4c/4d), 2026-11 | v2 notes 14 and 22 asked for those principles |
| Premium finish (gold fill + sweep, glow, Difference flash/blocks, film) | the general minimal-style rules (2026-12-04 After Effects recordings) | the base style of this reel |
| `references/SOUND.md` kit and rules | the general minimal-style sound recipe | the sound kit used on Ad 2 |
| `scripts/transcribe.py` | the general minimal-style scripts | word timings |
| Remotion code, caption editor, mix/stems scripts | the Ad 2 project `D:\minimal-work\edits\5280-ad2` and `E:\Noel chodna 3\_caption_editor` | the delivered build |

## 4. Log for later reels

Add a dated section per reel: the notes, what changed, any new rule.
