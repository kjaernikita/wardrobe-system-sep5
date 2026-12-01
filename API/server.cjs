const express = require("express");

const app = express();
app.use(require("cors")({ origin: "http://127.0.0.1:5500" }));
const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error("GEMINI_API_KEY mangler i terminalen.");
  process.exit(1);
}

app.use(express.json());

app.use(express.static(require("node:path").join(__dirname, "..", "website")));

app.post("/api/outfit", async (req, res) => {
  const question = req.body?.question;

  if (typeof question !== "string" || !question.trim()) {
    return res.status(400).json({ error: "Skriv et spørgsmål først." });
  }

  const prompt = `Foreslå ét outfit på dansk.
Brug kun disse stykker tøj: hvid skjorte, sorte habitbukser og hvide sneakers.
Brugerens spørgsmål: ${question}`;

  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      },
    );

    if (!response.ok) {
      console.error(`Gemini returnerede HTTP ${response.status}.`);
      return res.status(502).json({ error: "Gemini kunne ikke svare." });
    }

    const data = await response.json();
    const answer = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!answer) {
      return res.status(502).json({ error: "Gemini gav intet outfitforslag." });
    }

    res.json({ answer });
  } catch (error) {
    console.error(error.message);
    res.status(502).json({ error: "Kunne ikke kontakte Gemini." });
  }
});

app.listen(3000, "127.0.0.1", () => {
  console.log("Wardrobe API kører på http://127.0.0.1:3000");
});
