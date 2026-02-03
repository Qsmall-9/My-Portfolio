'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

type Language = 'en' | 'zh'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  isHydrated: boolean
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    // 标记客户端已水合
    setIsHydrated(true)
    
    // 从 localStorage 读取保存的语言设置
    const savedLanguage = localStorage.getItem('language') as Language
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'zh')) {
      setLanguage(savedLanguage)
    }
  }, [])

  // 更新 HTML 标签的 lang 和 className 属性
  useEffect(() => {
    if (isHydrated) {
      const htmlElement = document.documentElement
      htmlElement.lang = language
      htmlElement.className = `trancy ${language === 'zh' ? 'zh-CN' : 'en'}`
    }
  }, [language, isHydrated])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    if (isHydrated) {
      localStorage.setItem('language', lang)
    }
  }

  const t = (key: string): string => {
    const langTranslations = translations[language]
    return langTranslations[key as keyof typeof langTranslations] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t, isHydrated }}>
      {children}
    </LanguageContext.Provider>
  )
}

const translations = {
  en: {
    // Navigation
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.services': 'Services',
    'nav.process': 'Process',
    'nav.contact': 'Contact',
    
    // Hero Section
    'hero.badge': 'AI & Automation',
    'hero.title1': 'Building Intelligence,',
    'hero.title2': 'Shaping the',
    'hero.title3': 'Future',
    'hero.subtitle': 'Reshaping business workflows and boosting enterprise efficiency with intelligent automation, AI Agents, and scalable Python solutions.',
    'hero.viewProjects': 'View Projects',
    'hero.startProject': 'Start a Project',
    
    // About Section
    'about.title': 'About Me',
    'about.paragraph1': 'I am a passionate developer with a strong focus on AI and automation. My journey in tech began with a fascination for how code could solve real-world problems, which led me to specialize in building intelligent systems that enhance efficiency and drive business growth.',
    'about.paragraph2': 'With experience in developing AI agents, automating complex workflows, and building full-stack applications, I enjoy tackling challenges and turning innovative ideas into practical solutions. I am always eager to learn new technologies and apply them to create impactful products.',
    'about.downloadResume': 'Download Resume',
    
    // Projects Section
    'projects.title': 'Featured Projects',
    'projects.subtitle': 'Real-world results of intelligent automation.',
    'projects.expandView': 'Expand View',
    'projects.viewDetails': 'View Details',
    
    // Skills Section
    'skills.title': 'Technical Skills',
    'skills.subtitle': 'A snapshot of the technologies I use to bring ideas to life.',
    'skills.frontend': 'Frontend',
    'skills.backend': 'Backend',
    'skills.aiAutomation': 'AI & Automation',
    'skills.toolsPlatforms': 'Tools & Platforms',
    
    // Services Section
    'services.title': 'Core Services',
    'services.subtitle': 'Professional solutions combining AI innovation with practical automation.',
    'services.aiAgents.title': 'AI Agents',
    'services.aiAgents.description': 'Custom conversational AI built on LLMs. From intelligent customer service bots to smart assistants using Coze and advanced prompt engineering.',
    'services.aiAgents.feature1': 'Natural Language Processing (NLP)',
    'services.aiAgents.feature2': 'Multi-platform Integration',
    'services.aiAgents.feature3': 'Fine-tuning & Optimization',
    'services.automation.title': 'Python Automation',
    'services.automation.description': 'Eliminate repetitive tasks with custom Python scripts. Designed for efficiency and accuracy.',
    'services.automation.feature1': 'Browser Automation',
    'services.automation.feature2': 'Data Extraction',
    'services.automation.feature3': 'API Integration',
    'services.wechat.title': 'WeChat Mini-Program Development',
    'services.wechat.description': 'Full-stack WeChat ecosystem development. Build interactive mini-programs to reach millions of users and drive business growth.',
    'services.wechat.feature1': 'Native WeChat Capabilities',
    'services.wechat.feature2': 'E-commerce System Integration',
    'services.wechat.feature3': 'User Analytics & Tracking',
    
    // Process Section
    'process.title': 'My Workflow',
    'process.subtitle': 'My personal approach to efficient project delivery.',
    'process.step1.title': 'Discovery',
    'process.step1.description': 'I start by deep diving into your workflow pain points, challenges, and automation opportunities to understand exactly what you need.',
    'process.step2.title': 'Solution Design',
    'process.step2.description': 'I architect a custom solution tailored specifically to your business goals and technical requirements, ensuring it fits your ecosystem.',
    'process.step3.title': 'Development',
    'process.step3.description': 'I build with agility and provide regular updates, so you are always in the loop and the final product meets your expectations.',
    'process.step4.title': 'Optimization',
    'process.step4.description': 'After launch, I monitor performance and fine-tune the solution to ensure it continues to deliver value and ROI as you scale.',
    
    // Contact Section
    'contact.title': "Let's Connect",
    'contact.subtitle': "I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.",
    'contact.sendEmail': 'Send Email',
    'contact.linkedin': 'LinkedIn',
    'contact.github': 'GitHub',
    
    // Footer
    'footer.copyright': 'All rights reserved.',
    
    // Project Detail Page
    'project.challenge': 'The Challenge',
    'project.solution': 'The Solution',
    'project.techStack': 'Tech Stack',
    'project.keyResults': 'Key Results',
    'projects.backToHome': 'Back to Home',
  },
  zh: {
    // Navigation
    'nav.about': '关于我',
    'nav.projects': '项目案例',
    'nav.skills': '技术技能',
    'nav.services': '核心服务',
    'nav.process': '工作流程',
    'nav.contact': '联系我',
    
    // Hero Section
    'hero.badge': 'AI & 自动化',
    'hero.title1': '构建智能，',
    'hero.title2': '塑造',
    'hero.title3': '未来',
    'hero.subtitle': '通过智能自动化、AI 代理和可扩展的 Python 解决方案，重塑业务工作流程，提升企业效率。',
    'hero.viewProjects': '查看项目',
    'hero.startProject': '开始项目',
    
    // About Section
    'about.title': '关于我',
    'about.paragraph1': '我是一名专注于 AI 和自动化的热情开发者。我的技术之旅始于对代码如何解决现实问题的着迷，这让我专注于构建能够提高效率并推动业务增长的智能系统。',
    'about.paragraph2': '凭借开发 AI 代理、自动化复杂工作流程和构建全栈应用程序的经验，我喜欢迎接挑战，将创新想法转化为实用解决方案。我总是渴望学习新技术并将其应用于创造有影响力的产品。',
    'about.downloadResume': '下载简历',
    
    // Projects Section
    'projects.title': '精选项目',
    'projects.subtitle': '智能自动化的真实成果。',
    'projects.expandView': '展开查看',
    'projects.viewDetails': '查看详情',
    
    // Skills Section
    'skills.title': '技术技能',
    'skills.subtitle': '我用来实现想法的技术快照。',
    'skills.frontend': '前端',
    'skills.backend': '后端',
    'skills.aiAutomation': 'AI & 自动化',
    'skills.toolsPlatforms': '工具 & 平台',
    
    // Services Section
    'services.title': '核心服务',
    'services.subtitle': '结合 AI 创新与实用自动化的专业解决方案。',
    'services.aiAgents.title': 'AI 代理',
    'services.aiAgents.description': '基于大语言模型构建的定制对话式 AI。从智能客服机器人到使用 Coze 和高级提示工程的智能助手。',
    'services.aiAgents.feature1': '自然语言处理 (NLP)',
    'services.aiAgents.feature2': '多平台集成',
    'services.aiAgents.feature3': '微调与优化',
    'services.automation.title': 'Python 自动化',
    'services.automation.description': '通过定制 Python 脚本消除重复性任务。专为效率和准确性而设计。',
    'services.automation.feature1': '浏览器自动化',
    'services.automation.feature2': '数据提取',
    'services.automation.feature3': 'API 集成',
    'services.wechat.title': '微信小程序开发',
    'services.wechat.description': '全栈微信生态系统开发。构建交互式小程序，触达数百万用户，推动业务增长。',
    'services.wechat.feature1': '原生微信功能',
    'services.wechat.feature2': '电商系统集成',
    'services.wechat.feature3': '用户分析与追踪',
    
    // Process Section
    'process.title': '我的工作流程',
    'process.subtitle': '我高效项目交付的个人方法。',
    'process.step1.title': '需求发现',
    'process.step1.description': '我首先深入了解您的工作流程痛点、挑战和自动化机会，以准确理解您的需求。',
    'process.step2.title': '解决方案设计',
    'process.step2.description': '我架构专门针对您的业务目标和技术要求定制的解决方案，确保它适合您的生态系统。',
    'process.step3.title': '开发实施',
    'process.step3.description': '我以敏捷的方式构建并提供定期更新，让您始终了解情况，确保最终产品符合您的期望。',
    'process.step4.title': '优化完善',
    'process.step4.description': '启动后，我监控性能并微调解决方案，确保它在您扩展时继续提供价值和投资回报率。',
    
    // Contact Section
    'contact.title': '让我们联系',
    'contact.subtitle': '我总是乐于讨论新项目、创意想法或成为您愿景一部分的机会。',
    'contact.sendEmail': '发送邮件',
    'contact.linkedin': '领英',
    'contact.github': 'GitHub',
    
    // Footer
    'footer.copyright': '版权所有。',
    
    // Project Detail Page
    'project.challenge': '项目挑战',
    'project.solution': '解决方案',
    'project.techStack': '技术栈',
    'project.keyResults': '关键成果',
    'projects.backToHome': '返回首页',
  }
}