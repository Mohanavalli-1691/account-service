require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const accountRoutes = require("./routes/accountRoutes");

app.use("/accounts", accountRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Account Service Running with DB" });
});

// 🔥 OPTIONAL: Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong" });
});

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
  console.log(`Account Service running on port ${PORT}`);
});
