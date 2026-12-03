#!/usr/bin/env python3
"""Build the Fettes session handouts: the Word briefings with both logos in the
page header and Bahnschrift as the font.

Usage:  python3 tools/build_fettes.py      (after python3 tools/build_docx.py)
Needs:  python-docx.

Reads docs/docx/briefings/*.docx and writes docs/Fettes session/*.docx.
Fonts: every style uses Bahnschrift. The font table names Times New Roman as
its alternative and declares the font family as "roman" (serif), so a copy of
Word without Bahnschrift substitutes Times New Roman. A .docx cannot name a
third choice; Times New Roman ships with Word on Windows and macOS, so the
Arial fallback should not be needed.
"""
import os, re, sys, zipfile, tempfile, shutil
from docx import Document
from docx.enum.text import WD_TAB_ALIGNMENT
from docx.shared import Cm

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'docs', 'docx', 'briefings')
OUT = os.path.join(ROOT, 'docs', 'Fettes session')
LOGOS = os.path.join(OUT, 'logos')
FONT, ALT = 'Bahnschrift', 'Times New Roman'
HULT_H, FETTES_H = Cm(1.3), Cm(1.6)   # the crest is taller than the wordmark, so it gets a little more height

def add_header(doc):
    for s in doc.sections:
        s.top_margin, s.header_distance = Cm(3.2), Cm(1.0)
        h = s.header; h.is_linked_to_previous = False
        p = h.paragraphs[0]; p.text = ''
        width = s.page_width - s.left_margin - s.right_margin
        p.paragraph_format.tab_stops.add_tab_stop(width, WD_TAB_ALIGNMENT.RIGHT)
        p.add_run().add_picture(os.path.join(LOGOS, 'hult.png'), height=HULT_H)
        p.add_run('\t').add_picture(os.path.join(LOGOS, 'fettes.png'), height=FETTES_H)

RFONTS = re.compile(r'<w:rFonts\b[^>]*/>')
NEW_RFONTS = f'<w:rFonts w:ascii="{FONT}" w:hAnsi="{FONT}" w:eastAsia="{FONT}" w:cs="{FONT}"/>'
FONT_ENTRY = (f'<w:font w:name="{FONT}"><w:altName w:val="{ALT}"/><w:charset w:val="00"/>'
              f'<w:family w:val="roman"/><w:pitch w:val="variable"/></w:font>')

def set_fonts(path):
    """Point every font reference at Bahnschrift, declare its fallback, and fix guide links."""
    src = zipfile.ZipFile(path); items = [(i, src.read(i)) for i in src.infolist()]; src.close()
    with zipfile.ZipFile(path, 'w', zipfile.ZIP_DEFLATED) as z:
        for info, data in items:
            n = info.filename
            if n in ('word/styles.xml', 'word/document.xml') or n.startswith('word/header'):
                x = data.decode('utf-8')
                if n == 'word/styles.xml' and '<w:rPrDefault>' in x and '<w:rFonts' not in x.split('</w:rPrDefault>')[0]:
                    x = x.replace('<w:rPrDefault><w:rPr>', '<w:rPrDefault><w:rPr>' + NEW_RFONTS, 1)
                data = RFONTS.sub(NEW_RFONTS, x).encode('utf-8')
            elif n == 'word/_rels/document.xml.rels':
                # Links to the guides were relative to docs/docx/briefings/; this folder is docs/Fettes session/.
                data = re.sub(r'Target="\.\./([A-Z_]+\.docx)"', r'Target="../docx/\1"', data.decode('utf-8')).encode('utf-8')
            elif n == 'word/theme/theme1.xml':
                x = data.decode('utf-8')
                data = re.sub(r'(<a:(?:major|minor)Font>\s*<a:latin typeface=")[^"]*', r'\g<1>' + FONT, x).encode('utf-8')
            elif n == 'word/fontTable.xml':
                x = data.decode('utf-8')
                x = re.sub(rf'<w:font w:name="{FONT}">.*?</w:font>', '', x, flags=re.S)
                data = x.replace('</w:fonts>', FONT_ENTRY + '</w:fonts>').encode('utf-8')
            z.writestr(info, data)

def main():
    if not os.path.isdir(SRC): sys.exit('run tools/build_docx.py first')
    os.makedirs(OUT, exist_ok=True)
    for name in sorted(f for f in os.listdir(SRC) if f.endswith('.docx')):
        doc = Document(os.path.join(SRC, name)); add_header(doc)
        out = os.path.join(OUT, name); doc.save(out); set_fonts(out)
        print(f'Fettes session/{name}')

if __name__ == '__main__':
    main()
