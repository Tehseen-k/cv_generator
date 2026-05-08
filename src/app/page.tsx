import { Button } from "@/components/ui/button";
import { FileText, Sparkles, LayoutTemplate, Download } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center min-h-[calc(100vh-4rem)] bg-gradient-to-b from-indigo-50 to-white">
      {/* Hero Section */}
      <section className="w-full py-20 md:py-32 flex flex-col items-center text-center px-4">
        <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-indigo-100 text-indigo-800 mb-6">
          <Sparkles className="w-3 h-3 mr-1" />
          Powered by Grok AI
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 max-w-4xl mb-6">
          Create a Professional Resume in <span className="text-indigo-600">Minutes</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mb-10">
          Upload your data, let AI enhance your content, pick a stunning template, and export a print-ready PDF. The smartest way to build your career.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/builder">
            <Button size="lg" className="w-full sm:w-auto text-base">
              Start Building Now
            </Button>
          </Link>
          <Link href="#how-it-works">
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-base bg-white">
              See How It Works
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section id="how-it-works" className="w-full max-w-6xl py-20 px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-sm border">
            <div className="h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center mb-4 text-indigo-600">
              <FileText className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">1. Upload Data</h3>
            <p className="text-slate-600 text-sm">Upload your existing CV or our structured Excel/TXT template to instantly extract data.</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-sm border">
            <div className="h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center mb-4 text-indigo-600">
              <Sparkles className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">2. AI Enhance</h3>
            <p className="text-slate-600 text-sm">Let Grok AI rewrite your summaries and experience bullet points for maximum impact.</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-sm border">
            <div className="h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center mb-4 text-indigo-600">
              <LayoutTemplate className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">3. Pick Template</h3>
            <p className="text-slate-600 text-sm">Choose from beautiful, ATS-friendly templates with live, real-time previews.</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-sm border">
            <div className="h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center mb-4 text-indigo-600">
              <Download className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">4. Export</h3>
            <p className="text-slate-600 text-sm">Download your polished CV as a high-quality PDF or DOCX file, ready to send.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
