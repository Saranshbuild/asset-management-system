const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// ✅ Get all assets
app.get("/api/assets", async (req, res) => {
  const result = await pool.query("SELECT * FROM assets ORDER BY id");
  res.json(result.rows);
});

// ✅ Add asset
app.post("/api/assets", async (req, res) => {
  const { name, type, owner } = req.body;
  const result = await pool.query(
    "INSERT INTO assets (name, type, owner) VALUES ($1,$2,$3) RETURNING *",
    [name, type, owner]
  );
  res.json(result.rows[0]);
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
