# Keeps every white line clear of its keyword: measures with Inter Tight metrics (line-height 1, y = box centre)
# and moves only the line's y (never x, size or style) when it crowds the keyword. Writes src/v3/layout.ts + <out.json>.
# usage (from the project folder): python declutter.py <in.json> <out.json> <group ids, e.g. 7 or 7,12>
# Group ids are required: only the groups a review note names may change (Ad 2 v4 re-spaced the whole video and was rejected).
import json, re, sys
src, out = sys.argv[1], sys.argv[2]
IDS = {int(x) for x in sys.argv[3].split(',')}
d = json.load(open(src, encoding='utf-8'))
BASE = 0.363  # baseline below the box centre, in em
ASC, XH, DESC = 0.75, 0.54, 0.21
asc = lambda t: ASC if re.search(r"[bdfhiklt'A-Z0-9!]", t) else XH
desc = lambda t: DESC if re.search(r'[gjpqy,]', t) else 0
moved = []
for g in d['captions']:
    if g['id'] not in IDS: continue
    hero = next((e for e in g['els'] if e['role'] == 'hero' and e['box'] == 'none' and e['color'] == 'gold'), None)
    if not hero: continue
    S, hb = hero['size'], hero['y'] + BASE * hero['size']
    htop, hbot = hb - asc(hero['text']) * S, hb + desc(hero['text']) * S
    for e in g['els']:
        if e is hero or e['role'] != 'lead': continue
        s, b = e['size'], e['y'] + BASE * e['size']
        if b < hb:  # line above: its baseline must sit >= 0.25 em above the keyword's tallest letters
            need = htop - 0.25 * s
            if b > need: moved.append((g['id'], e['text'], e['y'], round(e['y'] - (b - need)))); e['y'] = round(e['y'] - (b - need))
        else:  # line below: a keyword descender only counts if it sits over this line (rough x by character share)
            hw, lw = len(hero['text']) * 0.5 * S, len(e['text']) * 0.47 * s
            hx = hero['x'] - (hw / 2 if hero['anchor'] == 'center' else hw if hero['anchor'] == 'right' else 0)
            lx = e['x'] - (lw / 2 if e['anchor'] == 'center' else lw if e['anchor'] == 'right' else 0)
            over = any(c in 'gjpqy,' and lx - 20 < hx + (i + 0.5) / len(hero['text']) * hw < lx + lw + 20 for i, c in enumerate(hero['text']))
            hbot = hb + (DESC * S if over else 0)  # its tallest letters must sit >= 0.25 em under the keyword's baseline / descenders
            top = b - asc(e['text']) * s
            need = hbot + 0.25 * s
            if top < need: moved.append((g['id'], e['text'], e['y'], round(e['y'] + (need - top)))); e['y'] = round(e['y'] + (need - top))
json.dump(d, open(out, 'w', encoding='utf-8'), indent=1)
for m in moved: print('group %d  "%s"  y %d -> %d' % m)
lay = {'global': d['global'], 'captions': [{k: v for k, v in g.items() if k not in ('notes', 'bgT', 'touched', 'aroll', 'kind')} for g in d['captions']]}
open('src/v3/layout.ts', 'w', encoding='utf-8', newline='\n').write(
    "// Caption layout designed by the editor in the Caption Layout Editor (their export; declutter.py touched only the flagged groups,\n"
    "// moving a white line vertically where it crowded the keyword). x = left / centre / right edge by anchor, y = vertical centre.\n"
    "export type LEl = {role: string; font: string; weight: number; size: number; track: number; color: string; case: string; box: string; italic?: boolean; id: string; text: string; words: number[]; anchor: string; x: number; y: number};\n"
    "export type LGroup = {id: number; s: number; e: number; anim: string; els: LEl[]};\n"
    "export const LAYOUT: {global: Record<string, any>; captions: LGroup[]} = " + json.dumps(lay) + ";\n")
