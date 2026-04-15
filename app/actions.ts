'use server'

import { log } from "console";
import { generateGeminiText } from "../lib/gemini";

const TEMPLATES = {
  marketing: {
    step1: "Analyze this topic for viral potential. Identify target audience and 3 high-traffic keywords.",
    step2: "Write a high-converting blog post with a strong hook and clear CTA. Tone: Energetic & Persuasive.",
    step3: "Format with emojis, bullet points, and SEO meta description."
  },
  realestate: {
    step1: "Analyze these property details. Highlight the best features (location, amenities, ROI).",
    step2: "Write a compelling property listing description that creates urgency. Tone: Professional & Inviting.",
    step3: "Format with a clear feature list, price section, and contact instructions."
  },
  recruiter: {
    step1: "Analyze this Job Title and Company. Identify the 3 most important skills required.",
    step2: "Write a professional Job Description that attracts top talent. Tone: Inspiring & Clear.",
    step3: "Format with clear sections: Requirements, Benefits, and 'How to Apply'."
  },
  book_author: {
    step1: "Analyze this book concept or chapter idea. Develop a deep narrative structure and character/theme suggestions.",
    step2: "Write a captivating book chapter or detailed scene. Focus on 'Show, Don't Tell' and immersive descriptions. Tone: Creative & Engaging.",
    step3: "Format with proper literary spacing, dialogue indentation, and a 'Next Steps' summary."
  },
  lawyer: {
    step1: "Analyze these legal facts or contract requirements. Identify potential risks and key legal obligations.",
    step2: "Draft a formal legal document, contract clause, or professional legal advice. Tone: Precise, Formal, and Authoritative.",
    step3: "Format with numbered clauses, bold definitions, and clear signature/execution blocks."
  },
  fitness_coach: {
    step1: "Analyze these fitness goals or health data. Identify the primary challenges and nutritional needs.",
    step2: "Create a personalized workout routine and nutrition plan. Focus on safety, consistency, and results. Tone: Motivational & Supportive.",
    step3: "Format with clear daily schedules, exercise tables, and a grocery list."
  }
};

export async function processPromptWorkflow(userInput: string, templateId: string = 'marketing') {
  const template = TEMPLATES[templateId as keyof typeof TEMPLATES] || TEMPLATES.marketing;

  try {
    // Step 1: Analyze
    const analysis = await generateGeminiText(
      `${template.step1} Topic: "${userInput}"`,
      "You are an expert analyst."
    );

    // Step 2: Generate
    const content = await generateGeminiText(
      `${template.step2} Based on analysis: ${analysis}. Input: ${userInput}`,
      "You are a specialized content creator."
    );

    // Step 3: Optimize
    const finalResult = await generateGeminiText(
      `${template.step3} Content: ${content}`,
      "You are an expert editor and formatter."
    );
    log("Final Result:", finalResult);
    return { finalResult };
  } catch (error: unknown) {
    console.error("Gemini Workflow Error:", error);

    if (error instanceof Error) {
      throw error;
    }

    throw new Error(`Failed to process specialized workflow with Gemini: ${String(error)}`);
  }
}
