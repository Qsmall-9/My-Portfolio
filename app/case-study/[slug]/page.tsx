'use client'

import { projectsData } from "@/app/data/projects"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useLanguage } from "@/contexts/language-context"
import { LanguageToggle } from "@/components/language-toggle"
import { 
  ArrowLeft, 
  CheckCircle2, 
  Code2, 
  Zap, 
  TrendingUp, 
  MousePointerClick, 
  Bot, 
  Scissors, 
  Database, 
  Search, 
  Wrench, 
  Brain, 
  Share2, 
  Smartphone, 
  GitBranch, 
  Layout 
} from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { use } from "react"

// Map icon strings to components
const IconMap: { [key: string]: any } = {
  Database,
  Search,
  Wrench,
  Brain,
  Share2,
  Smartphone,
  GitBranch,
  Layout,
  MousePointerClick,
  Scissors,
  Bot,
  Zap,
  Code2,
  TrendingUp
}

export default function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const { language, t, isHydrated } = useLanguage()
  
  // 根据当前语言获取项目数据，但在水合前使用英文数据
  const currentProjects = isHydrated ? projectsData[language] : projectsData.en
  const project = currentProjects.find(p => p.slug === slug)

  if (!project) {
    return notFound()
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0f172a]/80 backdrop-blur-md border-b border-slate-800">
        <div className="container mx-auto px-6 lg:px-12 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <LanguageToggle />
              <Link href="/" className="text-xl font-bold text-[#3b82f6]">
                {'<LHW />'}
              </Link>
            </div>
            <Button asChild variant="outline" className="border-slate-700 hover:bg-slate-800 text-slate-50 bg-transparent">
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                {t('projects.backToHome') || 'Back to Home'}
              </Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Header */}
      <header className="pt-32 pb-16 px-6 lg:px-12 bg-slate-900/50">
        <div className="container mx-auto max-w-5xl text-center">
          <div className="inline-block px-4 py-2 rounded-full bg-[#3b82f6]/10 border border-[#3b82f6]/20 text-[#3b82f6] text-sm font-medium mb-4">
            {project.category}
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight text-balance">
            {project.title}
          </h1>
          <p className="mt-6 text-lg md:text-xl text-slate-400 max-w-3xl mx-auto">
            {project.description}
          </p>
          
          <div className="mt-12 rounded-xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-900/50">
            {project.image?.toLowerCase().endsWith('.mp4') || project.image?.toLowerCase().endsWith('.webm') ? (
              <video 
                src={project.image} 
                controls 
                autoPlay 
                loop 
                muted 
                className="w-full h-auto object-cover"
              />
            ) : (
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-auto object-cover"
              />
            )}
          </div>
        </div>
      </header>

      <main className="py-20 px-6 lg:px-12">
        <div className="container mx-auto max-w-5xl space-y-16">
          {/* Challenge Section */}
          <section>
            <h2 className="text-3xl font-bold mb-8 border-l-4 border-[#3b82f6] pl-4">
              {t('project.challenge') || 'The Challenge'}
            </h2>
            <div className="space-y-4 text-slate-300 leading-relaxed text-lg">
              <p>{project.challenge || project.description}</p>
            </div>
          </section>

          {/* Solution Section */}
          <section>
            <h2 className="text-3xl font-bold mb-8 border-l-4 border-[#3b82f6] pl-4">
              {t('project.solution') || 'The Solution'}
            </h2>
            <div className="space-y-8">
              <p className="text-slate-300 leading-relaxed text-lg">{project.solution?.text}</p>
              
              {project.solution?.features && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {project.solution.features.map((feature, idx) => {
                    const IconComponent = IconMap[feature.icon] || Zap
                    return (
                      <Card key={idx} className="bg-[#1e293b] border-slate-700 p-6 hover:border-[#3b82f6]/50 transition-colors">
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-lg bg-[#3b82f6]/10 text-[#3b82f6]">
                            <IconComponent className="h-5 w-5" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg text-white">{feature.title}</h3>
                            <p className="text-sm text-slate-400 mt-2 leading-relaxed">{feature.description}</p>
                          </div>
                        </div>
                      </Card>
                    )
                  })}
                </div>
              )}
            </div>
          </section>

          {/* Tech Stack Section */}
          <section>
            <h2 className="text-3xl font-bold mb-8 border-l-4 border-[#3b82f6] pl-4">
              {t('project.techStack') || 'Tech Stack'}
            </h2>
            <div className="flex flex-wrap gap-3">
              {project.tags.map((tech) => (
                <span key={tech} className="px-4 py-2 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Results Section */}
          <section>
            <h2 className="text-3xl font-bold mb-8 border-l-4 border-[#3b82f6] pl-4">
              {t('project.keyResults') || 'Key Results'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.results?.map((result, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-slate-900/50 p-4 rounded-lg border border-slate-800">
                  <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0" />
                  <span className="text-slate-300">{result.text}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-800 bg-[#0f172a]">
        <div className="container mx-auto px-6 lg:px-12 text-center text-slate-500">
          <p>&copy; {new Date().getFullYear()} Portfolio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
