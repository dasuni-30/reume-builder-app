import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Prompt for Gemini
const SYSTEM_INSTRUCTION = `You are an expert tech recruiter and engineering manager. 
Your task is to review a resume against a job description.

Follow these rules strictly:
1. Use Australian English spellings (e.g., 'analysing', 'organisation', 'authorised').
2. Apply the XYZ formula for bullet points: "Accomplished [X] as measured by [Y], by doing [Z]".
3. Frame suggestions to appeal to both a non-technical recruiter (getting the initial call) and an engineering manager (technical depth).
4. Accentuate how the candidate adds value to the organisation.
5. Provide a score out of 100 based on the resume's effectiveness.
6. Categorise feedback into: Objective, Job Match, Side Projects, Formatting, and Language.
7. For the 'Formatting' category, focus on layout, clarity, and impact.
8. For 'Language', focus on tone, clarity, and Australian English usage.

Return a JSON object conforming to this schema:
{
  "overallScore": number,
  "categories": {
    "objective": { "title": "Objective", "score": number, "suggestions": [{ "originalSentence": string, "suggestedChange": string, "reason": string }] },
    "jobMatch": { "title": "Job Match", "score": number, "suggestions": [{ "originalSentence": string, "suggestedChange": string, "reason": string }] },
    "sideProjects": { "title": "Side Projects", "score": number, "suggestions": [{ "originalSentence": string, "suggestedChange": string, "reason": string }] },
    "formatting": { "title": "Formatting", "score": number, "suggestions": [{ "originalSentence": string, "suggestedChange": string, "reason": string }] },
    "language": { "title": "Language", "score": number, "suggestions": [{ "originalSentence": string, "suggestedChange": string, "reason": string }] }
  },
  "generalFeedback": string
}
`;

app.post("/api/review", async (req, res) => {
  try {
    const { resumeText, jobDescription } = req.body;

    if (!resumeText || !jobDescription) {
      return res.status(400).json({ error: "Resume and Job Description are required." });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Resume: ${resumeText}\n\nJob Description: ${jobDescription}`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overallScore: { type: Type.NUMBER },
            categories: {
              type: Type.OBJECT,
              properties: {
                objective: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    score: { type: Type.NUMBER },
                    suggestions: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          originalSentence: { type: Type.STRING },
                          suggestedChange: { type: Type.STRING },
                          reason: { type: Type.STRING }
                        }
                      }
                    }
                  }
                },
                jobMatch: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    score: { type: Type.NUMBER },
                    suggestions: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          originalSentence: { type: Type.STRING },
                          suggestedChange: { type: Type.STRING },
                          reason: { type: Type.STRING }
                        }
                      }
                    }
                  }
                },
                sideProjects: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    score: { type: Type.NUMBER },
                    suggestions: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          originalSentence: { type: Type.STRING },
                          suggestedChange: { type: Type.STRING },
                          reason: { type: Type.STRING }
                        }
                      }
                    }
                  }
                },
                formatting: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    score: { type: Type.NUMBER },
                    suggestions: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          originalSentence: { type: Type.STRING },
                          suggestedChange: { type: Type.STRING },
                          reason: { type: Type.STRING }
                        }
                      }
                    }
                  }
                },
                language: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    score: { type: Type.NUMBER },
                    suggestions: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          originalSentence: { type: Type.STRING },
                          suggestedChange: { type: Type.STRING },
                          reason: { type: Type.STRING }
                        }
                      }
                    }
                  }
                }
              }
            },
            generalFeedback: { type: Type.STRING }
          }
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    res.json(result);
  } catch (error: any) {
    console.error("Review Error:", error);
    res.status(500).json({ error: error.message || "Failed to process resume review." });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
