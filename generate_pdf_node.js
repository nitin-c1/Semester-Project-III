import fs from 'fs';
import path from 'path';
import PDFDocument from 'pdfkit';

const txtPath = path.resolve('PROJECT_OVERVIEW.txt');
const pdfPath = path.resolve('PROJECT_OVERVIEW.pdf');

if (!fs.existsSync(txtPath)) {
  console.error('Text file not found at', txtPath);
  process.exit(1);
}

const text = fs.readFileSync(txtPath, 'utf8');

const doc = new PDFDocument({ margin: 40, size: 'A4' });
const writeStream = fs.createWriteStream(pdfPath);

doc.pipe(writeStream);

doc.font('Helvetica').fontSize(12);

const lines = text.split(/\r?\n/);
lines.forEach((line) => {
  if (line.trim() === '') {
    doc.moveDown();
  } else {
    doc.text(line, { align: 'left' });
  }
});

doc.end();

writeStream.on('finish', () => {
  console.log('PDF created at', pdfPath);
});
