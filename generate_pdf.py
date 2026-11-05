import sys
from fpdf import FPDF
import pathlib

txt_path = pathlib.Path(r'D:\VS Code\SemProject\PROJECT_OVERVIEW.txt')
pdf_path = pathlib.Path(r'D:\VS Code\SemProject\PROJECT_OVERVIEW.pdf')

if not txt_path.is_file():
    print('Text file not found', file=sys.stderr)
    sys.exit(1)

with txt_path.open('r', encoding='utf-8') as f:
    text = f.read()

pdf = FPDF()
pdf.set_auto_page_break(auto=True, margin=15)
pdf.add_page()
pdf.set_font('Helvetica', size=12)

# Split into lines and write
for line in text.splitlines():
    # Encode to avoid errors; handle empty lines
    if line.strip() == '':
        pdf.ln(5)
    else:
        pdf.multi_cell(w=0, h=5, txt=line, align='L')
    # Add extra spacing after headings maybe

pdf.output(str(pdf_path))
print('PDF created at', pdf_path)

