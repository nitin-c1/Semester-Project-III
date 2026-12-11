import pathlib
import sys
from fpdf import FPDF

BASE_DIR = pathlib.Path(__file__).resolve().parent
txt_path = BASE_DIR / 'PROJECT_OVERVIEW.txt'
pdf_path = BASE_DIR / 'PROJECT_OVERVIEW.pdf'

UNICODE_REPLACEMENTS = {
    '\u2013': '-',
    '\u2014': '--',
    '\u2018': "'",
    '\u2019': "'",
    '\u201c': '"',
    '\u201d': '"',
    '\u2022': '*',
    '\u2026': '...',
    '\u202f': ' ',
    '\u00a0': ' ',
    '\u2192': '->',
}


def to_latin1(value: str) -> str:
    """Normalize common UTF-8 punctuation for FPDF's built-in Latin-1 fonts."""
    for src, target in UNICODE_REPLACEMENTS.items():
        value = value.replace(src, target)
    return value.encode('latin-1', errors='replace').decode('latin-1')


if not txt_path.is_file():
    print('Text file not found', file=sys.stderr)
    sys.exit(1)

with txt_path.open('r', encoding='utf-8') as f:
    text = f.read()

pdf = FPDF()
pdf.set_auto_page_break(auto=True, margin=15)
pdf.add_page()
pdf.set_font('Helvetica', size=12)

for line in text.splitlines():
    if line.strip() == '':
        pdf.ln(5)
    else:
        pdf.multi_cell(w=0, h=5, txt=to_latin1(line), align='L')

pdf.output(str(pdf_path))
print('PDF created at', pdf_path)

