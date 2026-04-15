# Project Structure: AI Prompt Orchestrator

This document outlines the directory structure and the responsibility of each file in the `prompt-flow-mvp` project.

## 📂 Directory Map

```text
prompt-flow-mvp/
├── app/                    # Next.js App Router
│   ├── actions.ts          # Server-side AI Workflow logic (Server Actions)
│   ├── globals.css         # Global styles & Tailwind directives
│   ├── layout.tsx          # Root layout (Fonts, Metadata)
│   └── page.tsx            # Main Landing Page / Dashboard UI
├── components/             # Reusable UI Components
│   └── PromptChain.tsx     # Core Orchestrator UI (Status, Input, PDF Export)
├── lib/                    # Shared utilities
│   └── ai-orchestrator.ts  # (Optional) Core AI logic abstractions
├── public/                 # Static assets (Images, Icons)
├── .env.local              # Environment variables (GEMINI_API_KEY) - DO NOT COMMIT
├── package.json            # Project dependencies and scripts
├── tailwind.config.ts      # Tailwind CSS configuration
└── postcss.config.js       # PostCSS configuration
```

## 🛠 Key Components

### 1. `app/actions.ts` (The Brain)
Handles the "Prompt Chaining" logic. It sequentially calls the Gemini API to:
- Analyze the user input.
- Generate a detailed outline.
- Write the final high-quality content.
- Optimize the formatting.

### 2. `components/PromptChain.tsx` (The Heart)
A client-side component that manages the interactive state:
- **Input Management:** Captures user ideas.
- **Visual Feedback:** Displays real-time progress steps with icons.
- **PDF Engine:** Uses `jsPDF` to generate professional business reports with headers, footers, and multi-page support.

### 3. `app/page.tsx` (The Face)
A clean, minimalist dashboard designed for high conversion and professional feel.

---

## 🚀 Tech Stack
- **Framework:** Next.js 14 (App Router)
- **AI Engine:** Google Gemini Pro (@google/generative-ai)
- **Styling:** Tailwind CSS + Lucide Icons
- **PDF Generation:** jsPDF
- **Backend:** Next.js Server Actions (Secure & Fast)
