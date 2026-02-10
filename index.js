const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;
const OFFICIAL_EMAIL = "garv0164.be23@chitkara.edu.in";

// ---------- Utility Functions ----------
const fibonacci = (n) => {
  let arr = [0, 1];
  for (let i = 2; i < n; i++) {
    arr.push(arr[i - 1] + arr[i - 2]);
  }
  return arr.slice(0, n);
};

const isPrime = (num) => {
  if (num < 2) return false;
  for (let i = 2; i * i <= num; i++) {
    if (num % i === 0) return false;
  }
  return true;
};

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
const hcfArray = (arr) => arr.reduce((a, b) => gcd(a, b));
const lcm = (a, b) => (a * b) / gcd(a, b);
const lcmArray = (arr) => arr.reduce((a, b) => lcm(a, b));

// ---------- HEALTH API ----------
app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: OFFICIAL_EMAIL,
  });
});

// ---------- BFHL API ----------
app.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;

    if (!body || Object.keys(body).length !== 1) {
      return res.status(400).json({ is_success: false });
    }

    if (body.fibonacci !== undefined) {
      return res.json({
        is_success: true,
        official_email: OFFICIAL_EMAIL,
        data: fibonacci(body.fibonacci),
      });
    }

    if (body.prime !== undefined) {
      return res.json({
        is_success: true,
        official_email: OFFICIAL_EMAIL,
        data: body.prime.filter(isPrime),
      });
    }

    if (body.lcm !== undefined) {
      return res.json({
        is_success: true,
        official_email: OFFICIAL_EMAIL,
        data: lcmArray(body.lcm),
      });
    }

    if (body.hcf !== undefined) {
      return res.json({
        is_success: true,
        official_email: OFFICIAL_EMAIL,
        data: hcfArray(body.hcf),
      });
    }

    if (body.AI !== undefined) {
      const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
          contents: [{ parts: [{ text: body.AI }] }],
        }
      );

      const answer =
        response.data.candidates[0].content.parts[0].text.split(" ")[0];

      return res.json({
        is_success: true,
        official_email: OFFICIAL_EMAIL,
        data: answer,
      });
    }

    res.status(400).json({ is_success: false });
  } catch (err) {
    res.status(500).json({ is_success: false });
  }
});

// ---------- START SERVER ----------
app.listen(PORT, () => {
  console.log("Server running on port 3000");
});
