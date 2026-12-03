#!/usr/bin/env python3
"""Convert the Word files to PDF.

Usage:  python3 tools/build_pdf.py      (after build_docx.py and build_fettes.py)
Needs:  LibreOffice (soffice) and fontconfig (fc-list).

docs/docx/**.docx          -> docs/pdf/**.pdf
docs/Fettes session/*.docx -> docs/Fettes session/*.pdf

Each file is converted from a temporary copy in which links to other .docx
files point at the matching .pdf. The Fettes files ask for Bahnschrift; if this
machine lacks it, the copy names Times New Roman instead, or Arial if that is
missing too, so the PDF uses the fallback chosen for the session rather than
LibreOffice's own substitute. The .docx files themselves are not changed.
"""
import os, re, sys, glob, shutil, subprocess, tempfile, zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(ROOT, 'docs')
CHAIN = ['Bahnschrift', 'Times New Roman', 'Arial']

def installed(family):
    out = subprocess.run(['fc-list', ':family=' + family, 'family'], capture_output=True, text=True).stdout
    return bool(out.strip())

def pdf_copy(src, dst, link_map, font):
    """Write a copy of src to dst with .docx link targets mapped and Bahnschrift replaced by font."""
    zin = zipfile.ZipFile(src); items = [(i, zin.read(i)) for i in zin.infolist()]; zin.close()
    with zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED) as z:
        for info, data in items:
            n = info.filename
            if n.endswith('.rels'):
                x = data.decode('utf-8')
                x = re.sub(r'Target="([^"]+)\.docx"', lambda m: f'Target="{link_map(m.group(1))}.pdf"', x)
                data = x.encode('utf-8')
            if font != CHAIN[0] and n.endswith('.xml') and n.startswith('word/'):
                data = data.decode('utf-8').replace(f'"{CHAIN[0]}"', f'"{font}"').encode('utf-8')
            z.writestr(info, data)

def convert(src, outdir, link_map, font, tmp):
    os.makedirs(outdir, exist_ok=True)
    copy = os.path.join(tmp, os.path.basename(src))
    pdf_copy(src, copy, link_map, font)
    subprocess.run(['soffice', '--headless', '--convert-to', 'pdf', '--outdir', outdir, copy],
                   check=True, capture_output=True, timeout=600)
    pdf = os.path.join(outdir, os.path.basename(src)[:-5] + '.pdf')
    if not os.path.exists(pdf): sys.exit(f'no PDF produced for {src}')
    print(os.path.relpath(pdf, DOCS))

def main():
    if not shutil.which('soffice'): sys.exit('LibreOffice (soffice) not found')
    font = next((f for f in CHAIN if installed(f)), CHAIN[-1])
    print(f'Fettes session font: {font}')
    with tempfile.TemporaryDirectory() as tmp:
        src_root = os.path.join(DOCS, 'docx')
        for src in sorted(glob.glob(os.path.join(src_root, '**', '*.docx'), recursive=True)):
            rel = os.path.relpath(os.path.dirname(src), src_root)
            outdir = os.path.normpath(os.path.join(DOCS, 'pdf', rel))
            convert(src, outdir, lambda t: t, CHAIN[0], tmp)       # links stay relative within docs/pdf/
        fettes = os.path.join(DOCS, 'Fettes session')
        for src in sorted(glob.glob(os.path.join(fettes, '*.docx'))):
            # Guide links point at ../docx/X.docx; their PDFs are in ../pdf/.
            convert(src, fettes, lambda t: re.sub(r'^\.\./docx/', '../pdf/', t), font, tmp)

if __name__ == '__main__':
    main()
