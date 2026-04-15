'use client'

import { useState, useRef } from 'react'
import { processPromptWorkflow } from '../app/actions'
import { Loader2, CheckCircle, Circle, PlayCircle, FileDown, Rocket, Home, Users, BookOpen, Scale, Dumbbell } from 'lucide-react'
import { jsPDF } from 'jspdf'

const TEMPLATE_OPTIONS = [
  { id: 'marketing', name: 'Marketer', icon: Rocket, color: 'text-blue-600', bg: 'bg-blue-50', desc: 'Viral blog posts & SEO content.' },
  { id: 'realestate', name: 'Real Estate', icon: Home, color: 'text-emerald-600', bg: 'bg-emerald-50', desc: 'High-converting property listings.' },
  { id: 'recruiter', name: 'Recruiter', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50', desc: 'Professional JD & hiring outreach.' },
  { id: 'book_author', name: 'Author', icon: BookOpen, color: 'text-orange-600', bg: 'bg-orange-50', desc: 'Storytelling, world-building & chapters.' },
  { id: 'lawyer', name: 'Legal Expert', icon: Scale, color: 'text-slate-700', bg: 'bg-slate-100', desc: 'Precise contracts & legal drafting.' },
  { id: 'fitness_coach', name: 'Health Coach', icon: Dumbbell, color: 'text-red-600', bg: 'bg-red-50', desc: 'Workout routines & nutrition plans.' },
]

export default function PromptChain() {
  const [input, setInput] = useState('')
  const [selectedTemplate, setSelectedTemplate] = useState('marketing')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [currentStep, setCurrentStep] = useState(0)
  const [result, setResult] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const steps = [
    "Analyzing based on Industry context",
    "Generating Specialized Content",
    "Optimizing for Target Audience"
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    setStatus('loading')
    setCurrentStep(0)
    setResult(null)
    setError(null)

    try {
      const interval = setInterval(() => {
        setCurrentStep(prev => (prev < 2 ? prev + 1 : prev))
      }, 3000)

      const response = await processPromptWorkflow(input, selectedTemplate)
      
      clearInterval(interval)
      setCurrentStep(2)
      setResult(response.finalResult)
      setStatus('success')
    } catch (err: any) {
      setError(err.message || "An error occurred.")
      setStatus('error')
    }
  }

  const pdfRef = useRef<HTMLDivElement | null>(null)

  const handleDownloadPDF = async () => {
    if (!result || !pdfRef.current) return
    const doc = new jsPDF({ unit: 'pt', format: 'a4' })

    await doc.html(pdfRef.current, {
      callback: (docInstance) => {
        docInstance.save(`${selectedTemplate}-content.pdf`)
      },
      x: 20,
      y: 20,
      html2canvas: {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
      },
    })
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      {/* Template Selection */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {TEMPLATE_OPTIONS.map((tmpl) => (
          <button
            key={tmpl.id}
            onClick={() => setSelectedTemplate(tmpl.id)}
            className={`p-5 rounded-2xl border-2 text-left transition-all ${
              selectedTemplate === tmpl.id ? 'border-blue-600 ring-4 ring-blue-50 shadow-md' : 'border-slate-100 hover:border-slate-200 bg-white'
            }`}
          >
            <tmpl.icon className={`w-8 h-8 mb-3 ${tmpl.color} ${tmpl.bg} p-1.5 rounded-lg`} />
            <h4 className="font-bold text-sm text-slate-800">{tmpl.name}</h4>
            <p className="hidden md:block text-xs text-slate-500 mt-1 leading-relaxed">{tmpl.desc}</p>
          </button>
        ))}
      </div>

      {/* Input Section */}
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-4">
        <label className="block text-sm font-semibold text-slate-700 uppercase tracking-wider">Provide details for your request</label>
        <div className="flex gap-2">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Tell us what you need..."
            className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            disabled={status === 'loading'}
          />
          <button 
            type="submit"
            disabled={status === 'loading'}
            className="bg-slate-900 hover:bg-black text-white px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {status === 'loading' ? <Loader2 className="w-5 h-5 animate-spin" /> : <PlayCircle className="w-5 h-5" />}
            Generate
          </button>
        </div>
      </form>

      {/* Status Tracking */}
      {status !== 'idle' && (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
             <div className="w-2 h-2 bg-blue-600 rounded-full animate-ping" />
             AI Strategy: {selectedTemplate.toUpperCase()}
          </h3>
          <div className="space-y-4">
            {steps.map((step, idx) => (
              <div key={idx} className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                idx === currentStep && status === 'loading' ? 'bg-blue-50 border-blue-200 text-blue-700' : 
                idx < currentStep || (status === 'success') ? 'bg-green-50 border-green-200 text-green-700' : 'bg-slate-50 border-slate-100 text-slate-400'
              }`}>
                {idx < currentStep || (status === 'success' && idx === 2) ? <CheckCircle className="w-6 h-6" /> : 
                 idx === currentStep && status === 'loading' ? <Loader2 className="w-6 h-6 animate-spin" /> : <Circle className="w-6 h-6" />}
                <span className="font-medium text-sm md:text-base">{step}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Result Section */}
      {result && (
        <>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center border-b pb-4 mb-6">
              <h2 className="text-xl md:text-2xl font-bold text-slate-900 capitalize italic">{selectedTemplate.replace('_', ' ')} Draft</h2>
              <button onClick={handleDownloadPDF} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-blue-100 transition-all active:scale-95">
                <FileDown className="w-5 h-5" /> Export PDF
              </button>
            </div>
            <div className="whitespace-pre-wrap text-slate-700 leading-relaxed prose max-w-none">
              {result}
            </div>
          </div>

          <div
            ref={pdfRef}
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '-9999px',
              top: 0,
              width: '595px',
              opacity: 0,
              pointerEvents: 'none',
            }}
          >
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200" style={{ width: '555px' }}>
              <div className="flex justify-between items-center border-b pb-4 mb-6">
                <h2 className="text-xl md:text-2xl font-bold text-slate-900 capitalize italic">{selectedTemplate.replace('_', ' ')} Draft</h2>
              </div>
              <div className="whitespace-pre-wrap text-slate-700 leading-relaxed prose max-w-none">
                {result}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}