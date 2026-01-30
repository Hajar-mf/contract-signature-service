const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

function signContract(contractFile, signaturePath) {
  const contractsDir = path.join(__dirname, "../contracts");
  const signedDir = path.join(__dirname, "../signed-contracts");

  if (!fs.existsSync(signedDir)) {
    fs.mkdirSync(signedDir, { recursive: true });
  }

  const originalPath = path.join(contractsDir, contractFile);
  const signedFileName = "SIGNED-" + contractFile;
  const signedPath = path.join(signedDir, signedFileName);

  if (!fs.existsSync(originalPath)) {
    throw new Error("Contrat introuvable");
  }

  const doc = new PDFDocument();

  doc.pipe(fs.createWriteStream(signedPath));

  // ⚠️ PDF simple (on régénère le contenu)
  doc.fontSize(18).text("CONTRAT DE TRAVAIL", { align: "center" });
  doc.moveDown(2);

  doc.fontSize(12).text("Contrat signé électroniquement");
  doc.moveDown(2);

  doc.text("Signature :");
  doc.moveDown();

  // 🖊️ IMAGE DE SIGNATURE
  doc.image(signaturePath, {
    width: 150,
  });

  doc.moveDown();
  doc.fontSize(10).text("Date de signature : " + new Date().toLocaleString());

  doc.end();

  return signedFileName;
}

module.exports = signContract;


