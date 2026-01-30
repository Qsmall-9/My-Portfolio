'use client'

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, CheckCircle2, Code2, Zap, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function CaseStudyPage() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0f172a]/80 backdrop-blur-md border-b border-slate-800">
        <div className="container mx-auto px-6 lg:px-12 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-xl font-bold text-[#3b82f6]">
                {'<Lhw />'}
            </Link>
            <Button asChild variant="outline" className="border-slate-700 hover:bg-slate-800 text-slate-50 bg-transparent">
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Header */}
      <header className="pt-32 pb-16 px-6 lg:px-12 bg-slate-900/50">
        <div className="container mx-auto max-w-5xl text-center">
          <div className="inline-block px-4 py-2 rounded-full bg-[#3b82f6]/10 border border-[#3b82f6]/20 text-[#3b82f6] text-sm font-medium mb-4">
            Python Automation
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight text-balance">
            Automated Business Intelligence Reporting
          </h1>
          <p className="mt-6 text-lg md:text-xl text-slate-400 max-w-3xl mx-auto">
            A deep dive into how a custom Python solution automated a complex reporting workflow, saving hundreds of hours and eliminating manual errors.
          </p>
        </div>
      </header>

      <main className="py-20 px-6 lg:px-12">
        <div className="container mx-auto max-w-5xl space-y-16">
          {/* Problem Section */}
          <section>
            <h2 className="text-3xl font-bold mb-8 border-l-4 border-[#3b82f6] pl-4">The Challenge</h2>
            <div className="space-y-4 text-slate-300 leading-relaxed">
              <p>The client, a fast-growing e-commerce company, was struggling with a manual and time-consuming reporting process. Every week, analysts spent over 20 hours manually gathering data from multiple sources (Google Analytics, Shopify, internal databases), cleaning it in Excel, and creating reports for different departments.</p>
              <p>This process was not only inefficient but also prone to human error, leading to inconsistent data and delayed decision-making. The goal was to create a fully automated system that could handle the entire workflow reliably and efficiently.</p>
            </div>
          </section>

          {/* Solution Section */}
          <section>
            <h2 className="text-3xl font-bold mb-8 border-l-4 border-[#3b82f6] pl-4">The Solution</h2>
            <div className="space-y-8">
              <p className="text-slate-300 leading-relaxed">I designed and developed a Python-based automation solution that orchestrated the entire reporting pipeline. The system was built to be modular, scalable, and easy to maintain.</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-[#1e293b] border-slate-700 p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-lg bg-[#3b82f6]/10 text-[#3b82f6]">
                      <Zap className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">Data Aggregation</h3>
                      <p className="text-sm text-slate-400 mt-1">Automated scripts connect to various APIs and databases to fetch raw data, eliminating manual downloads.</p>
                    </div>
                  </div>
                </Card>
                <Card className="bg-[#1e293b] border-slate-700 p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-lg bg-[#3b82f6]/10 text-[#3b82f6]">
                      <Code2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">Data Processing</h3>
                      <p className="text-sm text-slate-400 mt-1">Using Pandas and NumPy, the data is cleaned, transformed, and merged into a unified format for analysis.</p>
                    </div>
                  </div>
                </Card>
                <Card className="bg-[#1e293b] border-slate-700 p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-lg bg-[#3b82f6]/10 text-[#3b82f6]">
                      <TrendingUp className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">Report Generation</h3>
                      <p className="text-sm text-slate-400 mt-1">The system generates customized reports with data visualizations (using Matplotlib/Seaborn) and distributes them via email.</p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </section>

          {/* Tech Stack Section */}
          <section>
            <h2 className="text-3xl font-bold mb-8 border-l-4 border-[#3b82f6] pl-4">Tech Stack</h2>
            <div className="flex flex-wrap gap-3">
              {['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'SQLAlchemy', 'Requests', 'Schedule'].map(tech => (
                <div key={tech} className="bg-slate-800 text-slate-300 text-sm font-medium px-3 py-1 rounded-full">{tech}</div>
              ))}
            </div>
          </section>

          {/* Results Section */}
          <section>
            <h2 className="text-3xl font-bold mb-8 border-l-4 border-[#3b82f6] pl-4">The Impact</h2>
            <div className="space-y-4">
              <p className="text-slate-300 leading-relaxed">The automated reporting system delivered significant and measurable results for the client:</p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 mr-3 text-[#10b981] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold">95% Reduction in Manual Work</h4>
                    <p className="text-slate-400">Reduced weekly reporting time from 20+ hours to less than 1 hour of supervision.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 mr-3 text-[#10b981] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold">100% Data Accuracy</h4>
                    <p className="text-slate-400">Eliminated human errors, ensuring data consistency and reliability for decision-making.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 mr-3 text-[#10b981] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold">Faster Insights</h4>
                    <p className="text-slate-400">Reports are now delivered daily, providing timely insights that were previously only available weekly.</p>
                  </div>
                </li>
              </ul>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 px-6 lg:px-12 border-t border-slate-800 mt-16">
        <div className="container mx-auto max-w-7xl text-center text-slate-500">
          &copy; {new Date().getFullYear()} All rights reserved.
        </div>
      </footer>
    </div>
  )
}
