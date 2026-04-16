import { config } from "dotenv";
import fetch from "node-fetch";

// Load environment variables
config({ path: ".env.local" });

const DEFAULT_MODEL = process.env.GEMINI_MODEL || "gemini-1.5-flash-latest";
const GEMINI_API_BASE = "https://generativelanguage.googleapis.com/v1beta/models";

function getGeminiApiKey() {
  const candidates = [
    process.env.GEMINI_API_KEY,
    process.env.NEXT_PUBLIC_GEMINI_API_KEY,
    process.env.GEMINI_API_KEY_OVERRIDE,
  ];

  const apiKey = candidates.find((value) => typeof value === "string" && value.trim().length > 0)?.trim();

  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not configured. Add it to .env.local or your deployment environment as GEMINI_API_KEY (or NEXT_PUBLIC_GEMINI_API_KEY for fallback)."
    );
  }

  return apiKey;
}

function extractText(responseData: any) {
  const parts = responseData?.candidates?.[0]?.content?.parts;

  if (!Array.isArray(parts)) {
    return "";
  }

  return parts
    .map((part) => part?.text || "")
    .join("")
    .trim();
}

export async function generateGeminiText(prompt: string, systemInstruction?: string) {
  const apiKey = getGeminiApiKey();
  const url = `${GEMINI_API_BASE}/${encodeURIComponent(DEFAULT_MODEL)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  console.log('Making request to:', url);

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [{ text: prompt }],
          },
        ],
        ...(systemInstruction
          ? {
              systemInstruction: {
                parts: [{ text: systemInstruction }],
              },
            }
          : {}),
      }),
    });

    console.log('Response status:', response.status);
    console.log('Response ok:', response.ok);

    const responseText = await response.text();
    console.log('Response text preview:', responseText.substring(0, 200));

    if (!response.ok) {
      throw new Error(`Gemini API error (${response.status}): ${responseText}`);
    }

    if (!response.ok) {
      throw new Error(`Gemini API error (${response.status}): ${responseText}`);
    }

    const data = responseText ? JSON.parse(responseText) : {};
    const text = extractText(data);

    if (!text) {
      throw new Error("Gemini API returned no text.");
    }

    return text;
  } catch (error) {
    console.error('Fetch error details:', error);
    throw error;
  }
}
