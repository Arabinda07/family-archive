import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Since we might be sending large audio files via base64, increase the limit
  app.use(express.json({ limit: "50mb" }));

  // API route to generate the story from the audio (base64)
  app.post("/api/story/generate", async (req, res) => {
    try {
      const { audioBase64, mimeType, promptQuestion } = req.body;

      if (!audioBase64 || !mimeType) {
        return res.status(400).json({ error: "Missing audio data" });
      }

      const audioPart = {
        inlineData: {
          mimeType,
          data: audioBase64,
        },
      };

      const systemInstruction = `You are an expert storyteller for a family archive. 
You will receive an audio recording of a family member answering the question: "${promptQuestion}".
Your task is to transcribe what they said, and then craft a beautifully written, engaging story based on their answer.
The tone should be warm, nostalgic, and written exactly as they spoke it (first-person narrative if they used it, but nicely formatted into flowing paragraphs). Do not add your own commentary, just polish their memory into a readable story format that preserves their voice.

Output a JSON object with:
- "title": A thoughtful, catchy title for this memory (max 6 words).
- "transcript": The polished story text. Use paragraph breaks (\\n\\n) where appropriate.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: { parts: [audioPart] },
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: "A short title for the story." },
              transcript: { type: Type.STRING, description: "The polished story text." },
            },
            required: ["title", "transcript"],
          },
        },
      });

      const text = response.text || "{}";
      const data = JSON.parse(text);
      res.json(data);
    } catch (error: any) {
      console.error("Error generating story:", error);
      res.status(500).json({ error: error.message || "Failed to generate story" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
