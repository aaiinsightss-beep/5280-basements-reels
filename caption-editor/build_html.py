# Inlines data.js into index.html -> one self-contained editor page in the reel's project folder.
# gen_data.py calls build(); run alone after UI-only edits: python build_html.py <project dir> "<Reel name>" <slug>
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))


def build(proj, reel, slug, data_js):
    html = open(f'{HERE}/index.html', encoding='utf-8').read()
    tag = '<script src="data.js"></script>'
    assert tag in html
    html = html.replace('{{REEL}}', reel).replace('{{SLUG}}', slug)
    out = os.path.join(proj, f'{reel} - Caption Layout Editor.html')
    open(out, 'w', encoding='utf-8').write(html.replace(tag, '<script>' + open(data_js, encoding='utf-8').read() + '</script>'))
    print('wrote', out)
    return out


if __name__ == '__main__':
    p = sys.argv[1]
    build(p, sys.argv[2], sys.argv[3], os.path.join(p, 'caption-editor', 'data.js'))
