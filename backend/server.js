require("dotenv").config();

console.log(process.env.GEMINI_API_KEY); 
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const { GoogleGenAI } = require("@google/genai");

const app = express();

app.use(cors());
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.post("/analyze", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        result: "No image uploaded",
      });
    }

    const imagePart = {
      inlineData: {
        mimeType: req.file.mimetype,
        data: req.file.buffer.toString("base64"),
      },
    };

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        imagePart,
        {
          text: `
          You are an AI for a Smart Civic Reporter app.

Analyze the uploaded image.

Return ONLY plain text in this format:

Issue Type:
Severity:
Short Description:
Suggested Action:

Do not use markdown.
Do not use **.
Do not use bullet points.
Keep the answer under 100 words. 
`,
        },
      ],
    });

    res.json({
      result: response.text,
    });
  }
  catch (err) {
  console.error("Backend Error:");
  console.error(err);

  res.status(500).json({
    result: err.message,
  });
} 
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
}); 