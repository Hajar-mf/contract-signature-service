const express = require("express");
const app = express();
const path = require("path");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const contractRoutes = require("./routes/contract.routes");

app.use("/api/contracts", contractRoutes);

// 📥 Télécharger les PDF signés
app.use(
  "/signed-contracts",
  express.static(path.join(__dirname, "signed-contracts"))
);

app.get("/", (req, res) => {
  res.send("Backend OK");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});





