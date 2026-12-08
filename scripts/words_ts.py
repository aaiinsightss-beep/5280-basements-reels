# words.json (from transcribe.py) -> src/words.ts, the timing truth every caption, card and cue reads (wt(i) = frame of word i).
# usage: python words_ts.py <words.json> <project dir>
import json, sys
W = json.load(open(sys.argv[1], encoding='utf-8'))
open(sys.argv[2] + '/src/words.ts', 'w', encoding='utf-8', newline='\n').write(
    'export const WORDS: {w: string; s: number; e: number}[] = ' + json.dumps([{'w': w['w'], 's': w['s'], 'e': w['e']} for w in W]) + ';\n')
for i, w in enumerate(W): print(i, w['s'], w['w'])
