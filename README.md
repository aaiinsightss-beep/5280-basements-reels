<p align="center">
  <img src="docs/img/hero.svg" alt="5280 Basements Reels: a Claude skill for vertical client reels" width="100%">
</p>

<p align="center">
  <b>A Claude Code skill that edits vertical reels for 5280 Basements &amp; Renovations in the exact style the client received on "5280 AD 2".</b><br>
  Everything in it was learned from five review rounds on that video, from a rejected first draft to the delivered file.
</p>

<p align="center">
  <a href="#pipeline">Pipeline</a> ·
  <a href="#the-look">The look</a> ·
  <a href="#from-v1-to-the-delivered-cut">v1 → delivered</a> ·
  <a href="#hard-rules">Hard rules</a> ·
  <a href="#install">Install</a> ·
  <a href="#repository-layout">Layout</a>
</p>

---

## What it does

You give Claude a new 5280 reel. The skill takes it from the raw footage to the client delivery:

1. **Cut** in Premiere Pro, rebuilt from the Frame.io screen recording (A-roll of Raul + basement b-roll).
2. **Transcript** with word timings: the timing truth for every caption, card and sound.
3. **Captions**: a start layout in the house positions, handed to the editor in a one-page **Caption Layout Editor**. Their exported JSON is built 1:1.
4. **Overlay** in Remotion: brand-gold captions, dark-glass list graphics, eased zooms, Difference flashes, film grain and the client's follow overlay.
5. **Review rounds** on a review page, fixing only what each note points at.
6. **Delivery**: a voice-only picture plus separate SFX and music stems, which the editor mixes.

It is **standalone**: the Remotion template, scripts, caption editor and the motion, finish and sound rules it needs are copied into this repository. It never reads or writes another skill.

## Pipeline

```mermaid
flowchart TD
    subgraph S1["1 · Cut (Premiere)"]
        direction LR
        A["Frame.io recording"] --> B["A-roll + b-roll cut"] --> C["Editor tightens,<br/>grades, exports"]
    end
    subgraph S2["2 · Captions + overlay (Remotion)"]
        direction LR
        D["Word transcript"] --> E["Caption start layout"] --> F["Caption Layout Editor"] --> G["Overlay render"]
    end
    subgraph S3["3 · Review + delivery"]
        direction LR
        H["Review page"] --> I["Voice-only video<br/>+ SFX.wav + Music.wav"] --> J["Editor mixes →<br/>client file"]
    end
    C --> D
    G --> H
    H -. "notes: fix only what is flagged" .-> G

    style F fill:#E8C38B,stroke:#C29256,color:#233D48
    style I fill:#233D48,stroke:#E8C38B,color:#fff
```

## The look

### Palette
The client's own colours, read from their logo and website, replace the generic gold of the base style.

<img src="docs/img/palette.svg" alt="Palette: champagne gold gradient, slate navy, white, dark glass" width="100%">

### Captions
One font (Inter Tight), one gold keyword per caption, a thin white line above and/or below. On A-roll the block sits on the chest; on b-roll it is centred.

<img src="docs/img/caption-anatomy.svg" alt="Caption positions on A-roll and b-roll" width="100%">

| Device | When | Ad 2 example |
|---|---|---|
| Lead + gold keyword + trailing line | most captions | *if you're in the* **Denver Metro** *area* |
| Caps lines + champagne pill | 3 emphasis moments | IT'S NOT ALWAYS / ABOUT THE **[PRICE]** |
| Champagne bar | 2 punch words | **! SHOW UP !** · **! DONE !** |
| Giant keyword | one moment | **normal** (230 px) |

### Layers
<img src="docs/img/layers.svg" alt="Layer stack from the video up to film grain" width="62%">

The cut, b-roll and grade come baked into the editor's export. Remotion adds the layers above it.

### Motion
<img src="docs/img/motion.svg" alt="Text rise curve and card landing spring" width="100%">

- **Text** rises 0.45 em out of an 8 px blur, word by word on the spoken words, settled in ~0.35 s. One element per text for its whole life.
- **Cards and rows** land on a soft spring with no blur. The item being said turns gold and grows 4 %; everything has rested before the cut.
- **Camera**: a fast zoom-out lands with the opening blur, then slow 1.2–2 s eased zooms on every A-roll shot. Two 6-frame Difference flashes on big cuts.

## From v1 to the delivered cut

| | v1 | Delivered |
|---|---|---|
| Keyword colour | generic soft gold | client champagne `#E8C38B` + navy `#233D48` |
| Text size | 50 px thin lines | 59–76 px thin lines, 108–230 px keywords |
| Caption layout | guessed by Claude | laid out by the editor in the Caption Layout Editor |
| Legibility | white text lost on bright rooms | soft two-layer shadow on all text + scrim on b-roll |
| Timing | captions a few frames off cuts | every caption edge snapped to the cut |
| Keyword entrance | letter flicker that swapped copies | one element, rising out of blur |
| Lists | frosted UI-kit cards | 2 × 2 dark-glass icon grid · growing checklist |
| B-roll under graphics | dimmed + blurred | untouched |
| Ending | "FOLLOW US" pill | client's follow overlay held to the last frame |
| Audio | mixed in | voice-only picture + SFX and music stems |

Every review note, round by round, with the change it caused: [`references/REVISIONS.md`](references/REVISIONS.md).

## Hard rules

1. **Fix only what is flagged.** A note on one frame changes that frame. Look-alike spots are listed and asked about, never changed silently.
2. **The editor's caption layout is their design.** Build it 1:1, with the editor's own CSS.
3. **Cut from the Frame.io recording only**, never from an older project's sequences.
4. **Brand colours**, no lower-third name tag.
5. **Captions sit on cuts.**
6. **Readable first**: big text, soft shadows, white lines never touching the keyword.
7. **Everything settles** before it is cut off.
8. **Graphics never dim or blur the b-roll.**
9. **One sound per landing**, on the exact frame. Stems, not a final mix.

The full list with reasons is in [`SKILL.md`](SKILL.md).

## Install

```powershell
git clone https://github.com/aaiinsightss-beep/5280-basements-reels "$HOME\.claude\skills\5280-basements-reels"
```

Claude Code picks the skill up from `~/.claude/skills/`. Start a session and say *"edit 5280 Ad 3"* or *"make this 5280 reel like Ad 2"*.

**Requirements:** Windows + PowerShell, ffmpeg, Node 20+, Python 3.12 with `faster_whisper`, Premiere Pro with an MCP bridge (cut stage only). The work folder defaults to `D:\minimal-work`.

**Not included** (licensed or client-owned): the footage, the sound-effects kit, the music bed and the client's follow overlay. `references/SOUND.md` names every sound file; point `SFX_DIR` and `MUSIC` at your copies.

## Quick start

```powershell
# 1. project from the editor's export
& "$HOME\.claude\skills\5280-basements-reels\scripts\new_project.ps1" -Name 5280-ad3 -Video "D:\exports\Ad 3.mp4"

# 2. words
cd D:\minimal-work\edits\5280-ad3
python "$HOME\.claude\skills\5280-basements-reels\scripts\transcribe.py" public\video.mp4 cut
python "$HOME\.claude\skills\5280-basements-reels\scripts\words_ts.py" cut\words.json .

# 3. caption editor page (after writing the group list in caption-editor\gen_data.py)
python caption-editor\gen_data.py .

# 4. stills, then the final picture and stems
.\stills.ps1 30 120 300 880
.\render_final.ps1 -Frames 1538 -Name 5280-ad3
python "$HOME\.claude\skills\5280-basements-reels\scripts\stems.py" "E:\Noel chodna 3\Ad v3\Export" "5280 Ad 3" 1538
```

## Repository layout

```
5280-basements-reels/
├── SKILL.md                  ← what Claude reads: rules + step-by-step workflow
├── references/
│   ├── STYLE.md              ← the delivered look in numbers
│   ├── REVISIONS.md          ← v1 → delivered: every note and what it changed
│   ├── MOTION.md             ← text rise, springs, highlights, settle rules
│   ├── CAPTION_EDITOR.md     ← the editor page, its JSON, how it is built
│   ├── FOOTAGE.md            ← Frame.io rebuild, b-roll rules, Premiere quirks
│   └── SOUND.md              ← sound kit, cue rules, stems delivery
├── template/                 ← Remotion project = the delivered Ad 2 overlay
│   ├── src/Main.tsx          ← layer order + the per-reel values
│   ├── src/v3/               ← Caps, Cards, Checklist, fx, k (kit), layout
│   ├── stills.ps1 · render_final.ps1 · preview_cards.ps1
├── caption-editor/           ← Caption Layout Editor (index.html) + builders
├── scripts/                  ← new_project, transcribe, words_ts, declutter, mix, stems
├── examples/5280-ad2/        ← delivered layout JSON, words, Main.tsx, cue list
└── docs/img/                 ← the diagrams in this README
```

## How the skill keeps learning

After every reel, the editor's notes and what they changed go into `references/REVISIONS.md`, and lasting rules move into `SKILL.md` or `STYLE.md`. Claude asks before changing a rule the editor did not state.

---

<sub>Built with Claude Code from the 5280 AD 2 project. Footage, brand and overlay belong to 5280 Basements &amp; Renovations LLC.</sub>
