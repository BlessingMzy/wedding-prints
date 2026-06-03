import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

let aiInstance: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiInstance) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is not defined of in secrets.");
    }
    aiInstance = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiInstance;
}

const app = express();
const PORT = 3000;

app.use(express.json());

// API route to generate exquisite wedding copy blocks
app.post("/api/gemini/generate-wording", async (req, res) => {
  try {
    const { type, names, date, venue, tone, additionalDetails } = req.body;
    
    if (!names) {
      return res.status(400).json({ error: "Couples names are required to generate personalized copy." });
    }

    const ai = getGeminiClient();

    let prompt = "";
    if (type === "monogram") {
      prompt = `Generate 5 elegant, luxury wedding monogram taglines or short slogans based on the names "${names}" and a tone of "${tone || "Sophisticated"}". 
      Keep them ultra-short (3-6 words), luxurious, and romantic. 
      Examples: "Together is our favorite place to be", "A lifetime of love begins", "Crafted in love".
      Format: Return ONLY a valid JSON string array of 5 options, e.g. ["Option 1", "Option 2", ...]. No markdown wrappers around the array.`;
    } else {
      prompt = `Draft a high-end luxury wedding invitation copy block for:
      Names: "${names}"
      Date: "${date || "TBD"}"
      Venue: "${venue || "TBD"}"
      Tone: "${tone || "Traditional & Formal"}"
      Additional info: "${additionalDetails || "None"}"
      
      Requirements:
      - Present 2 distinct variations (Variation A and Variation B).
      - Include the host line, invite line, couple names, date and time, location, and reception line.
      - Make the language look incredibly polished, expensive, and poetic.
      - Return a JSON object with keys: "variationA" (string with HTML or line breaks) and "variationB" (string with HTML or line breaks). No markdown wrappers around the JSON.`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        temperature: 0.7,
        responseMimeType: "application/json",
      }
    });

    const resultText = response.text || "{}";
    const data = JSON.parse(resultText.trim());
    return res.json({ success: true, data });
  } catch (error: any) {
    console.error("Gemini copywriter error:", error);
    return res.status(500).json({ 
      success: false, 
      error: error.message || "Failed to draft wording using the creative studio AI assistant." 
    });
  }
});

// Setup Vite Dev server middleware or static distribution
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`The Wedding Prints server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
