const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

function generateContract(data) {
  const contractsDir = path.join(__dirname, '../contracts');

  // 🔒 Forcer la création du dossier
  if (!fs.existsSync(contractsDir)) {
    fs.mkdirSync(contractsDir, { recursive: true });
  }

  const fileName = `contract-${Date.now()}.pdf`;
  const filePath = path.join(contractsDir, fileName);

  console.log('📄 Génération du PDF ici :', filePath);

  const doc = new PDFDocument();
  doc.pipe(fs.createWriteStream(filePath));

  doc.fontSize(18).text('CONTRAT DE TRAVAIL', { align: 'center' });
  doc.moveDown();

  doc.fontSize(12).text(`Entreprise : Capgemini`);
  doc.text(`Type : ${data.type}`);
  doc.moveDown();

  doc.text(`Nom : ${data.candidate.name}`);
  doc.text(`Poste : ${data.candidate.position}`);
  doc.text(`Date de début : ${data.candidate.startDate}`);
  doc.text(`Salaire : ${data.candidate.salary}`);

  doc.end();

  return fileName;
}

module.exports = generateContract;




