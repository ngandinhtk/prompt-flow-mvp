import PromptChain from "../components/PromptChain";
import { Sparkles } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen pb-20">
      {/* Header Section */}
      <header className="bg-white border-b border-slate-200 py-12 px-6 mb-12">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm font-bold tracking-wide uppercase">
            <Sparkles className="w-4 h-4" />
            Next-Gen AI Orchestrator
          </div>
          <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight">
            Transform Ideas into <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Polished Products</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Our multi-step AI workflow doesn't just write. <br />
            It analyzes, plans, and optimizes to ensure the highest quality output for your digital business.
          </p>
        </div>
      </header>

      {/* Main Orchestrator UI */}
      <PromptChain />
      
      {/* Footer Info */}
      <footer className="mt-20 text-center text-slate-400 text-sm">
        <p>&copy; 2026 AI Prompt Orchestrator MVP. Powered by Gemini Pro.</p>
      </footer>
    </main>
  );
}