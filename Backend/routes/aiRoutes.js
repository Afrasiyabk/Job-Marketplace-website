import express from "express";
import axios from "axios";
const router = express.Router();

router.post("/generate-job", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ success: false, message: "Prompt is required" });
    }

   const response = await axios.post(
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
  {
    contents: [
      { parts: [{ text: prompt }] }
    ],
    // optionally other params: temperature, max_output_tokens, etc.
  },
  {
    params: { key: process.env.GEMINI_API_KEY },
    headers: { "Content-Type": "application/json" }
  }
);
    const aiText =
      response.data.candidates?.[0]?.content?.parts?.[0]?.text || "No response from AI.";

    res.json({ success: true, jobText: aiText });
  } catch (error) {
    console.error("AI Error:", error.response?.data || error.message);
    res.status(500).json({
      success: false,
      message: "Error generating AI response",
      error: error.response?.data || error.message,
    });
  }
});





export default router;
