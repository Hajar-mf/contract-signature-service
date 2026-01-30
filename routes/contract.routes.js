const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const signContract = require("../services/signatureService");

const upload = multer({
  dest: "uploads/",
});

router.post("/sign", upload.single("signature"), (req, res) => {
  try {
    const { contractFile } = req.body;

    if (!req.file || !contractFile) {
      return res.status(400).json({
        error: "Signature ou contrat manquant",
      });
    }

    const signedFile = signContract(contractFile, req.file.path);

    res.json({
      message: "Contrat signé avec succès",
      signedFile,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;







