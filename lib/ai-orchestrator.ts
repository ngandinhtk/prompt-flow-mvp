import { generateGeminiText } from "./gemini";

export interface FlowStep {
  id: string;
  name: string;
  status: 'idle' | 'running' | 'completed' | 'error';
  result?: string;
}

export async function runOrchestrator(userInput: string, onUpdate: (steps: FlowStep[]) => void) {
  const steps: FlowStep[] = [
    { id: '1', name: 'Analyzing & Planning', status: 'idle' },
    { id: '2', name: 'Generating Detailed Content', status: 'idle' },
    { id: '3', name: 'Optimizing & Formatting', status: 'idle' },
  ];

  try {
    steps[0].status = 'running';
    onUpdate([...steps]);
    const prompt1 = `Analyze the following topic and create a professional outline: "${userInput}"`;
    steps[0].result = await generateGeminiText(prompt1, "You are an expert analyst.");
    steps[0].status = 'completed';
    onUpdate([...steps]);

    steps[1].status = 'running';
    onUpdate([...steps]);
    const prompt2 = `Based on this outline: ${steps[0].result}, write a detailed, high-quality blog post or report. Use a professional tone. Topic: ${userInput}`;
    steps[1].result = await generateGeminiText(prompt2, "You are a specialized content creator.");
    steps[1].status = 'completed';
    onUpdate([...steps]);

    steps[2].status = 'running';
    onUpdate([...steps]);
    const prompt3 = `Format this content using beautiful Markdown. Add relevant emojis and ensure it's easy to read. Content: ${steps[1].result}`;
    steps[2].result = await generateGeminiText(prompt3, "You are an expert editor and formatter.");
    steps[2].status = 'completed';
    onUpdate([...steps]);

    return steps[2].result;
  } catch (error) {
    console.error("Orchestrator Error:", error);
    steps.forEach(s => { if (s.status === 'running') s.status = 'error'; });
    onUpdate([...steps]);
    throw error;
  }
}
