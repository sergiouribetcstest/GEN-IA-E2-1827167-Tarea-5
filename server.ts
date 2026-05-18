import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// CV Analysis Route
app.post("/api/analyze-cv", async (req, res) => {
  const { cvText } = req.body;

  if (!cvText) {
    return res.status(400).json({ error: "No CV text provided" });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          role: "user",
          parts: [{ text: `Analiza el siguiente CV de una persona en el sector IT y extrae la información solicitada en formato JSON: \n\n ${cvText}` }]
        }
      ],
      config: {
        systemInstruction: "Eres un experto en Recursos Humanos especializado en el sector IT. Analizas currículums para extraer información clave de manera objetiva y profesional.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            professionalSummary: {
              type: Type.STRING,
              description: "Un resumen profesional conciso (máximo 3 frases).",
            },
            technicalSkills: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Lista de habilidades técnicas principales.",
            },
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Lista de fortalezas profesionales identificadas.",
            },
            weaknesses: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Lista de posibles debilidades o áreas de mejora.",
            },
            yearsOfExperience: {
              type: Type.NUMBER,
              description: "Número total estimado de años de experiencia.",
            },
            vacancyCompatibility: {
              type: Type.NUMBER,
              description: "Porcentaje de compatibilidad general con roles IT estándar (0-100).",
            },
            finalRecommendation: {
              type: Type.STRING,
              description: "Una recomendación final profesional sobre si contratar o no para una posición IT.",
            },
            location: {
              type: Type.STRING,
              description: "Ubicación del candidato (Ciudad, País) si está disponible.",
            },
            workPreference: {
              type: Type.STRING,
              description: "Preferencia de trabajo (Remoto, Híbrido, Presencial) si está disponible.",
            },
          },
          required: [
            "professionalSummary",
            "technicalSkills",
            "strengths",
            "weaknesses",
            "yearsOfExperience",
            "vacancyCompatibility",
            "finalRecommendation",
            "location",
            "workPreference"
          ],
        },
      },
    });

    const analysis = JSON.parse(response.text as string);
    res.json({ analysis });
  } catch (error) {
    console.error("Error analyzing CV:", error);
    res.status(500).json({ error: "Failed to analyze CV. Please try again later." });
  }
});

// Vite Middleware & Static Assets
async function setupVite() {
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

setupVite();
