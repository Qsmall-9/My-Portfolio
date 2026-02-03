'use client'

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Link as LinkIcon, Maximize2 } from "lucide-react"
import Link from "next/link"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog"
import Autoplay from "embla-carousel-autoplay"
import { Bot, Zap, Smartphone, Code2, Database, Cloud, Github, Linkedin, Mail, ArrowRight, CheckCircle2, TrendingUp } from "lucide-react"
import { projects } from "@/app/data/projects"

export default function PortfolioPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0f172a]/80 backdrop-blur-md border-b border-slate-800">
        <div className="container mx-auto px-6 lg:px-12 py-4">
          <div className="flex items-center justify-between">
            <div className="text-xl font-bold text-[#3b82f6]">
              {'<LHW />'}
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#about" className="text-sm text-slate-400 hover:text-slate-50 transition-colors">
                About
              </a>
              <a href="#projects" className="text-sm text-slate-400 hover:text-slate-50 transition-colors">
                Projects
              </a>
              <a href="#skills" className="text-sm text-slate-400 hover:text-slate-50 transition-colors">
                Skills
              </a>
              <a href="#services" className="text-sm text-slate-400 hover:text-slate-50 transition-colors">
                Services
              </a>
              <a href="#process" className="text-sm text-slate-400 hover:text-slate-50 transition-colors">
                Process
              </a>
              <a href="#contact" className="text-sm text-slate-400 hover:text-slate-50 transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 lg:px-12">
        <div className="container mx-auto max-w-7xl">
          <div className="max-w-4xl space-y-6">
            <div className="inline-block px-4 py-2 rounded-full bg-[#3b82f6]/10 border border-[#3b82f6]/20 text-[#3b82f6] text-sm font-medium mb-4">
              AI & Automation
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight text-balance">
              Building Intelligence,
              <br />
              <span className="text-slate-400">Shaping the</span>{' '}
              <span className="text-[#3b82f6]">Future</span>.
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 leading-relaxed max-w-3xl">
              Reshaping business workflows and boosting enterprise efficiency with intelligent automation, AI Agents, and scalable Python solutions.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <Button asChild className="bg-[#3b82f6] text-white hover:bg-[#2563eb] px-6 py-6 text-base">
                <a href="#projects">
                  View Projects
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button asChild variant="outline" className="border-slate-700 hover:bg-slate-800 text-slate-50 px-6 py-6 text-base bg-transparent">
                <a href="#contact">
                  Start a Project
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-20 px-6 lg:px-12">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold text-balance">About Me</h2>
            <p className="text-lg text-slate-400 leading-relaxed">
              I am a passionate developer with a strong focus on AI and automation. My journey in tech began with a fascination for how code could solve real-world problems, which led me to specialize in building intelligent systems that enhance efficiency and drive business growth.
            </p>
            <p className="text-lg text-slate-400 leading-relaxed">
              With experience in developing AI agents, automating complex workflows, and building full-stack applications, I enjoy tackling challenges and turning innovative ideas into practical solutions. I am always eager to learn new technologies and apply them to create impactful products.
            </p>
            <Button asChild variant="outline" className="border-slate-700 hover:bg-slate-800 text-slate-50 bg-transparent">
              <a href="/resume.pdf" download>
                Download Resume
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-16 lg:px-20 bg-slate-900/50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">
              Featured Projects
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Real-world results of intelligent automation.
            </p>
          </div>

          <Carousel
            plugins={[
              Autoplay({
                delay: 4000,
              }) as any,
            ]}
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {projects.map((project, index) => (
                <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card className="bg-[#1e293b] border-slate-700 overflow-hidden group h-full flex flex-col hover:border-[#3b82f6]/50 transition-all duration-300">
                      <div className="aspect-video relative overflow-hidden bg-slate-900/50">
                        {project.image ? (
                          <Dialog>
                            <DialogTrigger asChild>
                              <div className="w-full h-full cursor-pointer relative">
                                <div className="absolute inset-0 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40">
                                  <span className="text-white font-medium flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
                                    <Maximize2 className="h-4 w-4" /> Expand View
                                  </span>
                                </div>
                                <img 
                                  src={project.image} 
                                  alt={project.title} 
                                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                                />
                              </div>
                            </DialogTrigger>
                            <DialogContent className="w-auto max-w-[90vw] h-auto max-h-[90vh] bg-transparent border-none shadow-none p-0 outline-none flex items-center justify-center">
                              <DialogTitle className="sr-only">{project.title} Preview</DialogTitle>
                              {project.image?.toLowerCase().endsWith('.mp4') || project.image?.toLowerCase().endsWith('.webm') ? (
                                <video 
                                  src={project.image} 
                                  controls 
                                  autoPlay 
                                  loop 
                                  muted 
                                  className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
                                />
                              ) : (
                                <img 
                                  src={project.image} 
                                  alt={project.title} 
                                  className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl" 
                                />
                              )}
                            </DialogContent>
                          </Dialog>
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center text-slate-600">
                            <span className="text-lg">Project Preview</span>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1e293b] to-transparent opacity-60 pointer-events-none" />
                        <div className="absolute bottom-4 left-4">
                          <span className="inline-block px-3 py-1 rounded-full bg-[#3b82f6] text-white text-xs font-medium">
                            {project.category}
                          </span>
                        </div>
                      </div>
                      
                      <div className="p-6 flex flex-col flex-grow">
                        <h3 className="text-xl font-bold mb-3 text-slate-50 group-hover:text-[#3b82f6] transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-slate-400 text-sm mb-6 leading-relaxed flex-grow">
                          {project.description}
                        </p>
                        
                        <div className="grid grid-cols-3 gap-4 mb-6 border-y border-slate-700/50 py-4">
                          {project.stats.map((stat, i) => (
                            <div key={i} className="text-center">
                              <div className="text-lg font-bold text-slate-50">{stat.value}</div>
                              <div className="text-xs text-slate-500 uppercase tracking-wider">{stat.label}</div>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.tags.map((tag, i) => (
                            <span key={i} className="text-xs px-2 py-1 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                              {tag}
                            </span>
                          ))}
                        </div>

                        <Button asChild className="w-full bg-slate-800 hover:bg-[#3b82f6] text-slate-50 border border-slate-700 hover:border-[#3b82f6] transition-all duration-300 mt-auto">
                          <Link href={`/case-study/${project.slug}`}>
                            View Details <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-12 bg-slate-800 border-slate-700 text-slate-400 hover:bg-[#3b82f6] hover:text-white" />
            <CarouselNext className="hidden md:flex -right-12 bg-slate-800 border-slate-700 text-slate-400 hover:bg-[#3b82f6] hover:text-white" />
          </Carousel>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 lg:px-12">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">
              Technical Skills
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              A snapshot of the technologies I use to bring ideas to life.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-slate-300 border-l-4 border-[#3b82f6] pl-4">Frontend</h3>
              <ul className="space-y-2">
                <li className="text-slate-400">React / Next.js</li>
                <li className="text-slate-400">TypeScript</li>
                <li className="text-slate-400">Tailwind CSS</li>
                <li className="text-slate-400">shadcn/ui</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-slate-300 border-l-4 border-[#3b82f6] pl-4">Backend</h3>
              <ul className="space-y-2">
                <li className="text-slate-400">Node.js</li>
                <li className="text-slate-400">Python (Flask, FastAPI)</li>
                <li className="text-slate-400">REST APIs</li>
                <li className="text-slate-400">Database Management</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-slate-300 border-l-4 border-[#3b82f6] pl-4">AI & Automation</h3>
              <ul className="space-y-2">
                <li className="text-slate-400">Coze</li>
                <li className="text-slate-400">Python Automation</li>
                <li className="text-slate-400">Prompt Engineering</li>
                <li className="text-slate-400">LLM Integration</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-slate-300 border-l-4 border-[#3b82f6] pl-4">Tools & Platforms</h3>
              <ul className="space-y-2">
                <li className="text-slate-400">Git & GitHub</li>
                <li className="text-slate-400">Vercel</li>
                <li className="text-slate-400">Docker</li>
                <li className="text-slate-400">WeChat DevTools</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 lg:px-12 bg-slate-900/50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">
              Core Services
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Professional solutions combining AI innovation with practical automation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Service Card 1 */}
            <Card className="group bg-[#1e293b] border-slate-700 p-8 hover:border-[#3b82f6]/50 transition-all duration-300">
              <div className="space-y-4">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-lg bg-[#3b82f6]/10 text-[#3b82f6] group-hover:scale-110 transition-transform">
                  <Bot className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-semibold text-slate-50">
                  AI Agents
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  Custom conversational AI built on LLMs. From intelligent customer service bots to smart assistants using Coze and advanced prompt engineering.
                </p>
                <ul className="space-y-2 pt-2">
                  <li className="flex items-center text-sm text-slate-400">
                    <CheckCircle2 className="h-4 w-4 mr-2 text-[#10b981]" />
                    Natural Language Processing (NLP)
                  </li>
                  <li className="flex items-center text-sm text-slate-400">
                    <CheckCircle2 className="h-4 w-4 mr-2 text-[#10b981]" />
                    Multi-platform Integration
                  </li>
                  <li className="flex items-center text-sm text-slate-400">
                    <CheckCircle2 className="h-4 w-4 mr-2 text-[#10b981]" />
                    Fine-tuning & Optimization
                  </li>
                </ul>
              </div>
            </Card>

            {/* Service Card 2 */}
            <Card className="group bg-[#1e293b] border-slate-700 p-8 hover:border-[#3b82f6]/50 transition-all duration-300">
              <div className="space-y-4">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-lg bg-[#3b82f6]/10 text-[#3b82f6] group-hover:scale-110 transition-transform">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-semibold text-slate-50">
                  Python Automation
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  Eliminate repetitive tasks with custom Python scripts. Designed for efficiency and accuracy.
                </p>
                <ul className="space-y-2 pt-2">
                  <li className="flex items-center text-sm text-slate-400">
                    <CheckCircle2 className="h-4 w-4 mr-2 text-[#10b981]" />
                    Browser Automation
                  </li>
                  <li className="flex items-center text-sm text-slate-400">
                    <CheckCircle2 className="h-4 w-4 mr-2 text-[#10b981]" />
                    Data Extraction
                  </li>
                  <li className="flex items-center text-sm text-slate-400">
                    <CheckCircle2 className="h-4 w-4 mr-2 text-[#10b981]" />
                    API Integration
                  </li>
                </ul>
              </div>
            </Card>

            {/* Service Card 3 */}
            <Card className="group bg-[#1e293b] border-slate-700 p-8 hover:border-[#3b82f6]/50 transition-all duration-300">
              <div className="space-y-4">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-lg bg-[#3b82f6]/10 text-[#3b82f6] group-hover:scale-110 transition-transform">
                  <Smartphone className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-semibold text-slate-50">
                  WeChat Mini-Program Development
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  Full-stack WeChat ecosystem development. Build interactive mini-programs to reach millions of users and drive business growth.
                </p>
                <ul className="space-y-2 pt-2">
                  <li className="flex items-center text-sm text-slate-400">
                    <CheckCircle2 className="h-4 w-4 mr-2 text-[#10b981]" />
                    Native WeChat Capabilities
                  </li>
                  <li className="flex items-center text-sm text-slate-400">
                    <CheckCircle2 className="h-4 w-4 mr-2 text-[#10b981]" />
                    E-commerce System Integration
                  </li>
                  <li className="flex items-center text-sm text-slate-400">
                    <CheckCircle2 className="h-4 w-4 mr-2 text-[#10b981]" />
                    User Analytics & Tracking
                  </li>
                </ul>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 px-6 lg:px-12">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">
              My Workflow
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              My personal approach to efficient project delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="relative">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-lg bg-[#3b82f6]/10 text-[#3b82f6] font-bold text-xl border border-[#3b82f6]/20">
                  1
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-slate-50">
                    Discovery
                  </h3>
                  <p className="text-slate-400 leading-relaxed">
                    I start by deep diving into your workflow pain points, challenges, and automation opportunities to understand exactly what you need.
                  </p>
                </div>
              </div>
              <div className="hidden lg:block absolute top-6 left-full w-full h-[2px] bg-gradient-to-r from-[#3b82f6]/50 to-transparent" />
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-lg bg-[#3b82f6]/10 text-[#3b82f6] font-bold text-xl border border-[#3b82f6]/20">
                  2
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-slate-50">
                    Solution Design
                  </h3>
                  <p className="text-slate-400 leading-relaxed">
                    I architect a custom solution tailored specifically to your business goals and technical requirements, ensuring it fits your ecosystem.
                  </p>
                </div>
              </div>
              <div className="hidden lg:block absolute top-6 left-full w-full h-[2px] bg-gradient-to-r from-[#3b82f6]/50 to-transparent" />
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-lg bg-[#3b82f6]/10 text-[#3b82f6] font-bold text-xl border border-[#3b82f6]/20">
                  3
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-slate-50">
                    Development
                  </h3>
                  <p className="text-slate-400 leading-relaxed">
                    I build with agility and provide regular updates, so you are always in the loop and the final product meets your expectations.
                  </p>
                </div>
              </div>
              <div className="hidden lg:block absolute top-6 left-full w-full h-[2px] bg-gradient-to-r from-[#3b82f6]/50 to-transparent" />
            </div>

            {/* Step 4 */}
            <div className="relative">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-lg bg-[#3b82f6]/10 text-[#3b82f6] font-bold text-xl border border-[#3b82f6]/20">
                  4
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-slate-50">
                    Optimization
                  </h3>
                  <p className="text-slate-400 leading-relaxed">
                    After launch, I monitor performance and fine-tune the solution to ensure it continues to deliver value and ROI as you scale.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 lg:px-12 bg-slate-900/50">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">
            Let's Connect
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-12">
            I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <a 
              href="mailto:hello@example.com" 
              className="flex items-center gap-3 px-8 py-4 rounded-xl bg-[#3b82f6] text-white hover:bg-[#2563eb] transition-all w-full sm:w-auto justify-center font-medium text-lg"
            >
              <Mail className="h-6 w-6" />
              <span>Send Email</span>
            </a>
            <a 
              href="#" 
              className="flex items-center gap-3 px-8 py-4 rounded-xl bg-[#1e293b] text-slate-300 border border-slate-700 hover:border-[#3b82f6] hover:text-white transition-all w-full sm:w-auto justify-center font-medium text-lg"
            >
              <Linkedin className="h-6 w-6" />
              <span>LinkedIn</span>
            </a>
            <a 
              href="#" 
              className="flex items-center gap-3 px-8 py-4 rounded-xl bg-[#1e293b] text-slate-300 border border-slate-700 hover:border-[#3b82f6] hover:text-white transition-all w-full sm:w-auto justify-center font-medium text-lg"
            >
              <Github className="h-6 w-6" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-800 text-center text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Your Name. All rights reserved.</p>
      </footer>
    </div>
  )
}
