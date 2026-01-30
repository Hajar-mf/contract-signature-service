const generator = require("../services/contractGenerator");
const signerService = require("../services/signature.service");

exports.createContract = async (req, res) => {
  try {
    const { type, candidate } = req.body;

    if (!type || !candidate) {
      return res.status(400).json({ error: "Données invalides" });
    }

    const contractPath = await generator.generateContract(type, {
      TYPE: type,
      CANDIDATE_NAME: candidate.name,
      POSITION: candidate.position,
      START_DATE: candidate.startDate,
      SALARY: candidate.salary
    });

    const signature = signerService.signContract(
      contractPath,
      candidate.name
    );

    res.json({
      message: "Contrat généré et signé",
      contractPath,
      signature
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
