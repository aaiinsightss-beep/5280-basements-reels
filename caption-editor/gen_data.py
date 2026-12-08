# Builds the caption layout editor for one reel: every caption group (the start layout below), a clean background
# still per group (no captions) and the review marks as red guides. Copy this file into <project>/caption-editor/,
# edit REEL / SLUG / CUTS / AR and the group list for the new reel, then run:
#   python gen_data.py <project dir> [review.json]
# The Ad 2 group list is left in as the worked example.
import base64, json, os, re, subprocess, sys

PROJ = sys.argv[1]
REVIEW = sys.argv[2] if len(sys.argv) > 2 else None
REEL, SLUG = '5280 Ad 2', '5280-ad2'
HERE = os.path.join(PROJ, 'caption-editor')
SKILL_EDITOR = os.path.expanduser('~/.claude/skills/5280-basements-reels/caption-editor')  # index.html + build_html.py
os.makedirs(HERE, exist_ok=True)

src = open(f'{PROJ}/src/words.ts', encoding='utf-8').read()
W = json.loads(src[src.index('= [') + 2:src.rindex(']') + 1])
# cut times (s) of public/video.mp4 and the A-roll spans: the same lists as AR in src/v3/Caps.tsx
CUTS = [3.966667, 7.3, 8.966667, 10.933333, 12.466667, 14.166667, 15.566667, 16.8, 18, 19.3, 20.633333, 21.7, 23.166667, 24.4, 27.233333, 27.966667, 28.566667, 29.2, 29.6, 31, 33.366667, 35.1, 36.4, 37.5, 41.633333, 43.066667, 44, 45.4, 46.433333]
AR = [[0, 3.966667], [7.3, 8.966667], [18, 19.3], [24.4, 27.233333], [29.6, 31], [37.5, 41.633333], [46.433333, 51.4]]
snap = lambda t: min(CUTS, key=lambda c: abs(c - t)) if abs(min(CUTS, key=lambda c: abs(c - t)) - t) <= 0.3 else t
isA = lambda t: any(a - 0.01 <= t < b - 0.01 for a, b in AR)
def low(w):
    return (w if re.match(r"^(I|I'm|Denver|Metro)[,.?]?$", w) else w.lower()).rstrip(',.')
say = lambda a, b: ' '.join(low(W[i]['w']) for i in range(a, b + 1))

LEAD = dict(role='lead', font='Inter Tight', weight=400, size=62, track=-0.04, color='white', case='none', box='none')
HERO = dict(role='hero', font='Inter Tight', weight=600, size=150, track=-0.058, color='gold', case='none', box='none')
G = []
def grp(s, e, kind, els, anim='up'):
    s, e = snap(s), snap(e)
    G.append(dict(id=len(G) + 1, s=round(s, 3), e=round(e, 3), kind=kind, aroll=isA(s), anim=anim, els=els))
def stack(s, e, top, hero, sub=None, size=150, anim='up'):
    els = []
    if top: els.append(dict(LEAD, id='top', text=say(*top), words=list(top)))
    els.append(dict(HERO, id='hero', text=hero[0], words=[hero[1], hero[1]], size=size))
    if sub: els.append(dict(LEAD, id='sub', text=say(*sub), words=list(sub)))
    grp(s, e, 'stack', els, anim)

stack(0, 1.02, (0, 1), ('red flag', 2), size=170, anim='flick')
stack(1.02, 2.38, (4, 4), ('homeowners', 5), (6, 8), 150)
stack(2.38, 3.97, (9, 11), ('basement contractor', 12), size=120, anim='left')
CAPS = dict(LEAD, weight=600, size=76, case='upper', track=-0.04)
grp(4.05, 5.88, 'pill', [dict(CAPS, id='l1', text="it's not always", words=[14, 16]), dict(CAPS, id='l2', text='about the', words=[17, 18]),
                         dict(CAPS, id='pill', role='hero', text='price', words=[19, 19], box='pill', color='navy')])
grp(5.88, 7.37, 'bar', [dict(LEAD, id='top', text=say(20, 23), words=[20, 23]), dict(HERO, id='bar', text='! SHOW UP !', words=[24, 24], size=104, weight=700, track=-0.035, color='navy', box='bar')])
stack(7.37, 8.76, (26, 29), ('Denver Metro', 30), (32, 32), 150)
stack(8.76, 11.01, (33, 36), ('work done', 37), (39, 41), 160, 'left')
stack(11.01, 12.56, (42, 45), ('frustrating', 46), (47, 48), 160, 'flick')
stack(12.56, 14.23, (49, 50), ("don't show up", 51), size=150)
stack(14.23, 15.71, (54, 56), ('torn apart', 57), size=165, anim='left')
stack(15.71, 16.98, (59, 60), ('everywhere', 61), size=160)
grp(16.98, 18.03, 'bar', [dict(LEAD, id='top', text=say(62, 64), words=[62, 64]), dict(HERO, id='bar', text='! DONE !', words=[65, 65], size=104, weight=700, track=-0.035, color='navy', box='bar')])
stack(18.03, 19.4, (66, 68), ('we do things', 69), size=150, anim='flick')
stack(19.4, 21.6, (72, 73), ('dedicated crews', 74), (76, 81), 140)
stack(21.6, 22.99, (82, 85), ('projects moving', 86), size=140, anim='left')
grp(22.99, 24.44, 'pill', [dict(CAPS, id='l1', text='from one stage', words=[88, 90]), dict(CAPS, id='l2', text='to the', words=[91, 92]),
                           dict(CAPS, id='pill', role='hero', text='next', words=[93, 93], box='pill', color='navy')])
stack(24.44, 25.95, (94, 95), ('dead time', 96), size=170, anim='flick')
stack(25.95, 27.23, (98, 100), ('entire project', 101), size=150)
stack(29.6, 31.1, (109, 111), ('finishing touches', 112), size=130, anim='left')
stack(31.1, 33.45, (114, 115), ('delays', 116), (117, 118), 180)
grp(33.45, 35.1, 'pill', [dict(CAPS, id='l1', text='but we work hard', words=[119, 122]), dict(CAPS, id='l2', text='to keep things', words=[123, 125]),
                          dict(CAPS, id='pill', role='hero', text='moving', words=[126, 126], box='pill', color='navy')])
# review v2 #17/#19: no navy strip; "as soon as possible" becomes its own bold centred block
stack(35.1, 36.4, (128, 132), ('normal', 133), size=230)
grp(36.4, 37.6, 'single', [dict(LEAD, id='solo', role='hero', text=say(134, 137), words=[134, 137], weight=700, size=96, color='white')], 'up')
stack(37.6, 38.82, (138, 139), ("shouldn't", 140), (141, 142), 170)
stack(38.82, 39.98, (143, 145), ('construction zone', 146), size=130, anim='left')
stack(39.98, 41.63, (148, 148), ('longer', 149), (150, 153), 190)
stack(47.35, 48.8, (170, 171), ('transformations', 172), size=140, anim='flick')
stack(48.8, 49.7, None, ('helpful tips', 173), size=160)
stack(49.7, 51.4, (175, 178), ('how we work', 179), size=160, anim='left')

# review marks -> guides on the group on screen at that frame (Vibemotion: time + marks.points px; Xtrox: t + markup a/b 0-1)
for n in (json.load(open(REVIEW, encoding='utf-8'))['comments'] if REVIEW else []):
    t = n.get('time', n.get('t', 0))
    g = next((g for g in G if g['s'] - 0.05 <= t < g['e']), None)
    if not g: continue
    marks = [[*m['points'][0], *m['points'][1]] for m in n.get('marks') or [] if m['type'] == 'rect']
    marks += [[m['a'][0] * 1080, m['a'][1] * 1920, m['b'][0] * 1080, m['b'][1] * 1920] for m in n.get('markup') or [] if m['type'] == 'rect']
    g.setdefault('notes', []).append(dict(n=n['n'], text=n['text'], marks=marks))

# clean background still per group: when the keyword has landed (or mid-group)
os.makedirs(f'{HERE}/bg', exist_ok=True)
for g in G:
    hw = W[[e for e in g['els'] if e['role'] == 'hero'][0]['words'][0]]['s']
    t = min(max(hw + 0.35, g['s'] + 0.1), g['e'] - 0.07)
    g['bgT'] = round(t, 3)
    out = f'{HERE}/bg/g{g["id"]:02d}.jpg'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{t:.3f}', '-i', f'{PROJ}/public/video.mp4', '-frames:v', '1', '-vf', 'scale=540:960', '-q:v', '4', out], check=True)
    g['bg'] = 'data:image/jpeg;base64,' + base64.b64encode(open(out, 'rb').read()).decode()

open(f'{HERE}/data.js', 'w', encoding='utf-8').write('window.CAPTIONS = ' + json.dumps(G) + ';' + chr(10))
print(len(G), 'groups;', sum(len(g.get('notes', [])) for g in G), 'review notes attached;', os.path.getsize(f'{HERE}/data.js') // 1024, 'KB')

sys.path.insert(0, SKILL_EDITOR)
from build_html import build  # one self-contained page (data inlined), easier to open and send around
build(PROJ, REEL, SLUG, f'{HERE}/data.js')
