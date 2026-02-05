const pool = require("../db");

exports.getAssets = async (req, res) => {
  const result = await pool.query("SELECT * FROM assets");
  res.json(result.rows);
};

exports.addAsset = async (req, res) => {
  const { name, type, status, assigned_to } = req.body;
  await pool.query(
    "INSERT INTO assets (name, type, status, assigned_to) VALUES ($1,$2,$3,$4)",
    [name, type, status, assigned_to]
  );
  res.json({ message: "Asset added" });
};
