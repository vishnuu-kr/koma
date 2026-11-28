import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY is not configured. Add it in Settings > Secrets to enable live AI image indexing.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '15mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/analyze-image', async (req, res) => {
    try {
      const { imageBase64, mimeType, filename } = req.body as {
        imageBase64?: string;
        mimeType?: string;
        filename?: string;
      };

      if (!imageBase64 || !mimeType) {
        res.status(400).json({ error: 'Missing imageBase64 or mimeType in request body.' });
        return;
      }

      const ai = getGeminiClient();

      const promptText = `You are Koma, a precision visual asset indexing engine.
Analyze this uploaded image${filename ? ` (original filename: ${filename})` : ''} and return clean structured visual metadata so a photographer or designer can find it later via natural language, color palette, objects, or lighting.
Provide:
- title: short 2 to 4 word editorial title
- category: one of "Architecture", "Product", "Landscape", "Editorial", "Street", "Botanical"
- caption: one clear natural-language sentence describing subject, material, lighting, and atmosphere
- objects: 4 to 7 concrete visible nouns/objects in lowercase
- lighting: short lighting phrase (e.g. "Golden hour", "Diffused studio", "Overcast dawn", "Twilight glow", "Morning window")
- mood: 2 to 3 evocative mood/style keywords in lowercase
- colors: array of 4 dominant hex colors extracted from the image (each formatted "#RRGGBB" with a concise color name)
- colorFamilies: array of 1 to 3 broad color family words from ["terracotta", "warm", "beige", "cream", "teal", "blue", "slate", "green", "emerald", "amber", "gold", "charcoal", "silver"]`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType,
                data: imageBase64,
              },
            },
            { text: promptText },
          ],
        },
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              category: { type: Type.STRING },
              caption: { type: Type.STRING },
              objects: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              lighting: { type: Type.STRING },
              mood: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              colors: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    hex: { type: Type.STRING },
                    name: { type: Type.STRING },
                  },
                },
              },
              colorFamilies: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        res.status(502).json({ error: 'The indexing model returned an empty response.' });
        return;
      }

      const parsed = JSON.parse(rawText);
      res.json({ analysis: parsed });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to analyze image.';
      const status = message.includes('GEMINI_API_KEY') ? 503 : 500;
      res.status(status).json({ error: message });
    }
  });

  if (isProduction) {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Koma server listening on http://localhost:${PORT}`);
  });
}

startServer();
