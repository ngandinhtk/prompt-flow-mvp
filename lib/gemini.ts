import { loadEnvConfig } from "@next/env";

// Load local env files when this module runs outside Next's normal bootstrap
// (for example in direct Node execution or other server-side tooling).
loadEnvConfig(process.cwd());

const DEFAULT_MODEL = process.env.GEMINI_MODEL || "gemini-flash-latest";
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

  const responseText = await response.text();

  if (!response.ok) {
    throw new Error(`Gemini API error (${response.status}): ${responseText}`);
  }

  const data = responseText ? JSON.parse(responseText) : {};
  const text = extractText(data);

  if (!text) {
    throw new Error("Gemini API returned no text.");
  }

  return text;
}
