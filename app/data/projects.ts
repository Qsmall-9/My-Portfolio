import { Bot, Zap, Smartphone, Code2, Database, Cloud, Github, Linkedin, Mail, ArrowRight, CheckCircle2, TrendingUp, MousePointerClick, Scissors, Brain, MessageSquare, Layers, Shield } from "lucide-react"

export const projectsData = {
  en: [
    {
      slug: "langchain-rag-agent",
      title: "LangChain RAG Intelligent Agent",
      category: "AI & RAG",
      description: "A RAG intelligent agent built with LangChain, featuring local knowledge base integration and custom API calls for accurate, context-aware responses.",
      stats: [
        { label: "Accuracy", value: "95%+" },
        { label: "Response Time", value: "<2s" },
        { label: "Knowledge Source", value: "Local + API" }
      ],
      tags: ["LangChain", "RAG", "Python", "LLM"],
      image: "/RAG.gif",
      challenge: "Businesses often struggle with generic AI responses that lack specific domain knowledge. The challenge was to create an agent that could securely access local proprietary data and external APIs to provide precise, context-aware answers without hallucination.",
      solution: {
        text: "I engineered a Retrieval-Augmented Generation (RAG) system using LangChain. The solution indexes local documents into a vector database for semantic search and connects to custom APIs for real-time data fetching, ensuring the LLM has the most relevant context.",
        features: [
          { title: "Vector Embeddings", description: "Converted local knowledge base into high-dimensional vector embeddings for semantic retrieval.", icon: "Database" },
          { title: "Hybrid Search", description: "Combined keyword and semantic search to maximize retrieval accuracy.", icon: "Search" },
          { title: "Custom Tool Use", description: "Enabled the agent to autonomously call external APIs when real-time data is needed.", icon: "Wrench" }
        ]
      },
      results: [
        { text: "Reduced support ticket volume by 40% via accurate automated answers" },
        { text: "Achieved <2s average response latency for complex queries" },
        { text: "Eliminated hallucinations on domain-specific questions" },
        { text: "Seamless integration with existing enterprise data silos" }
      ]
    },
    {
      slug: "ai-customer-service",
      title: "AI-Powered Customer Service Agent",
      category: "AI Agent",
      description: "An enterprise-level AI customer service agent built on Coze, handling over 1,000 daily inquiries with contextual memory and seamless CRM integration.",
      stats: [
        { label: "Resolution Rate", value: "87%" },
        { label: "Availability", value: "24/7" },
        { label: "Channels", value: "Web/Mobile" }
      ],
      tags: ["Coze", "NLP", "CRM Integration"],
      image: "/coze.gif",
      challenge: "Scaling customer support manually is costly and leads to inconsistent service quality. The goal was to deploy an always-on AI agent capable of handling high volumes of inquiries while maintaining a human-like understanding of context and history.",
      solution: {
        text: "Leveraging the Coze platform, I designed a sophisticated AI agent with long-term memory and multi-turn conversation capabilities. It integrates directly with the CRM to pull user data and personalize interactions.",
        features: [
          { title: "Contextual Memory", description: "Remembers past interactions to provide continuous and personalized support.", icon: "Brain" },
          { title: "CRM Sync", description: "Real-time read/write access to customer records for actionable support.", icon: "Database" },
          { title: "Multi-Channel", description: "Deployed across Web, WhatsApp, and WeChat from a single codebase.", icon: "Share2" }
        ]
      },
      results: [
        { text: "Automated handling of 87% of routine customer inquiries" },
        { text: "Seamless multi-turn conversation flow" },
        { text: "Personalized user experience based on CRM data" },
        { text: "Available 24/7 with zero downtime" }
      ]
    },
    {
      slug: "interactive-product-prototype",
      title: "Interactive Product Prototype",
      category: "Mockingbot Prototype",
      description: "A high-fidelity interactive prototype for a new mobile application, created with Mockingbot. Includes complete user flows and animations.",
      stats: [
        { label: "Screens", value: "10+" },
        { label: "Interactions", value: "20+" },
        { label: "User-tested", value: "Yes" }
      ],
      tags: ["Mockingbot", "UI/UX", "Prototyping"],
      image: "/project-wechat.gif",
      challenge: "Visualizing complex user flows before development is critical to minimize rework. The project needed a high-fidelity prototype that felt like a real app to validate UX decisions with stakeholders and users.",
      solution: {
        text: "Using Mockingbot, I created a pixel-perfect interactive prototype. It covers all major user journeys, including complex animations and state transitions, allowing for realistic user testing and immediate feedback.",
        features: [
          { title: "High Fidelity", description: "Indistinguishable from the final coded product in look and feel.", icon: "Smartphone" },
          { title: "Complex Logic", description: "Implemented conditional logic within the prototype to simulate real app behavior.", icon: "GitBranch" },
          { title: "Rapid Iteration", description: "Enabled daily design updates based on user feedback sessions.", icon: "Zap" }
        ]
      },
      results: [
        { text: "Validated core user flows before writing a single line of code" },
        { text: "Identified and fixed 15+ usability issues during testing" },
        { text: "Accelerated development phase by providing clear visual specs" },
        { text: "Secured stakeholder buy-in through realistic demos" }
      ]
    },
    {
      slug: "harmonyos-weather-app",
      title: "HarmonyOS Weather App",
      category: "HarmonyOS App",
      description: "A native HarmonyOS weather application featuring real-time forecasts, desktop widgets, and a smooth user experience designed for the Harmony ecosystem.",
      stats: [
        { label: "Performance", value: "60 FPS" },
        { label: "App Size", value: "<50MB" },
        { label: "API Latency", value: "<100ms" }
      ],
      tags: ["HarmonyOS", "ArkTS", "API Integration"],
      image: "/weather.gif",
      challenge: "Building for a new ecosystem like HarmonyOS requires adhering to specific design guidelines and performance constraints. The goal was to create a lightweight, battery-efficient weather app that felt native to the OS.",
      solution: {
        text: "I developed the application using ArkTS, optimizing for HarmonyOS's distributed architecture. The app features a clean UI, atomic service widgets, and efficient background data fetching to minimize battery impact.",
        features: [
          { title: "Native Performance", description: "Built with ArkTS for 60fps smooth animations and instant launch.", icon: "Zap" },
          { title: "Service Widgets", description: "Interactive desktop widgets allowing quick view without opening the app.", icon: "Layout" },
          { title: "Cross-Device", description: "Seamlessly adapts layout across phones, tablets, and watches.", icon: "Smartphone" }
        ]
      },
      results: [
        { text: "Successfully deployed native HarmonyOS application" },
        { text: "Mastered ArkTS and distributed architecture concepts" },
        { text: "Implemented efficient background data synchronization" },
        { text: "Optimized battery usage to <1% daily impact" }
      ]
    },
    {
      slug: "python-automation",
      title: "Maestra Subtitle Automation & AI Generation",
      category: "Python Automation",
      description: "A high-performance Python automation tool for the Maestra platform. Features high-CPS subtitle slicing, automated clicking, and AI-driven content regeneration.",
      stats: [
        { label: "Processing Speed", value: "High CPS" },
        { label: "Accuracy", value: "95%" },
        { label: "AI Integration", value: "GenAI" }
      ],
      tags: ["Python", "Selenium", "Maestra", "AI"],
      image: "/project-python.gif",
      challenge: "The project required precise and rapid interaction with the Maestra web platform to handle subtitle processing tasks. The manual process of slicing subtitles and regenerating content was extremely time-consuming and repetitive. Key challenges included the need for high-speed clicking (High CPS) to navigate the interface efficiently, precise subtitle slicing logic, and integrating an AI workflow to automatically generate new, contextually accurate sentences to replace existing subtitles.",
      solution: {
        text: "I developed a custom Python automation script designed to interact directly with the Maestra web interface. The solution leverages high-performance automation libraries to simulate rapid user interactions and integrates with Generative AI for content creation.",
        features: [
          { title: "High-CPS Automation", description: "Implemented optimized clicking algorithms to achieve high Clicks Per Second (CPS), significantly speeding up UI interactions.", icon: "MousePointerClick" },
          { title: "Subtitle Slicing", description: "Automated logic to precisely slice and segment subtitles based on timing and content requirements.", icon: "Scissors" },
          { title: "AI Generation", description: "Integrated AI workflows to automatically 'Generate New' sentences, replacing subtitles with fresh, AI-generated content.", icon: "Bot" }
        ]
      },
      results: [
        { text: "Drastically reduced manual processing time" },
        { text: "Achieved high-CPS execution for rapid UI navigation" },
        { text: "Automated content regeneration via AI" },
        { text: "Seamless integration with Maestra platform" }
      ]
    }
  ],
  zh: [
    {
      slug: "langchain-rag-agent",
      title: "LangChain RAG 智能代理",
      category: "AI & RAG",
      description: "基于 LangChain 构建的 RAG 智能代理，具备本地知识库集成和自定义 API 调用功能，提供准确的上下文感知响应。",
      stats: [
        { label: "准确率", value: "95%+" },
        { label: "响应时间", value: "<2s" },
        { label: "知识来源", value: "本地 + API" }
      ],
      tags: ["LangChain", "RAG", "Python", "LLM"],
      image: "/RAG.gif",
      challenge: "企业经常面临通用 AI 响应缺乏特定领域知识的问题。挑战在于创建一个能够安全访问本地专有数据和外部 API 的代理，以提供精确、上下文感知的答案，避免幻觉。",
      solution: {
        text: "我使用 LangChain 构建了一个检索增强生成（RAG）系统。该解决方案将本地文档索引到向量数据库中进行语义搜索，并连接到自定义 API 进行实时数据获取，确保 LLM 拥有最相关的上下文。",
        features: [
          { title: "向量嵌入", description: "将本地知识库转换为高维向量嵌入，用于语义检索。", icon: "Database" },
          { title: "混合搜索", description: "结合关键词和语义搜索，最大化检索准确性。", icon: "Search" },
          { title: "自定义工具使用", description: "使代理能够在需要实时数据时自主调用外部 API。", icon: "Wrench" }
        ]
      },
      results: [
        { text: "通过准确的自动化答案减少了 40% 的支持工单量" },
        { text: "复杂查询的平均响应延迟达到 <2s" },
        { text: "消除了特定领域问题的幻觉" },
        { text: "与现有企业数据孤岛无缝集成" }
      ]
    },
    {
      slug: "ai-customer-service",
      title: "AI 驱动的客户服务代理",
      category: "AI 代理",
      description: "基于 Coze 构建的企业级 AI 客户服务代理，每日处理超过 1,000 次咨询，具备上下文记忆和无缝 CRM 集成。",
      stats: [
        { label: "解决率", value: "87%" },
        { label: "可用性", value: "24/7" },
        { label: "渠道", value: "Web/移动端" }
      ],
      tags: ["Coze", "NLP", "CRM 集成"],
      image: "/coze.gif",
      challenge: "手动扩展客户支持成本高昂且导致服务质量不一致。目标是部署一个全天候 AI 代理，能够处理大量咨询，同时保持对上下文和历史的人性化理解。",
      solution: {
        text: "利用 Coze 平台，我设计了一个具有长期记忆和多轮对话能力的复杂 AI 代理。它直接与 CRM 集成，提取用户数据并个性化交互。",
        features: [
          { title: "上下文记忆", description: "记住过去的交互，提供连续和个性化的支持。", icon: "Brain" },
          { title: "CRM 同步", description: "对客户记录的实时读写访问，提供可操作的支持。", icon: "Database" },
          { title: "多渠道", description: "从单一代码库部署到 Web、WhatsApp 和微信。", icon: "Share2" }
        ]
      },
      results: [
        { text: "自动处理 87% 的常规客户咨询" },
        { text: "无缝的多轮对话流程" },
        { text: "基于 CRM 数据的个性化用户体验" },
        { text: "24/7 可用，零停机时间" }
      ]
    },
    {
      slug: "interactive-product-prototype",
      title: "交互式产品原型",
      category: "墨刀原型",
      description: "使用墨刀创建的新移动应用程序高保真交互原型。包含完整的用户流程和动画。",
      stats: [
        { label: "页面数", value: "10+" },
        { label: "交互数", value: "20+" },
        { label: "用户测试", value: "是" }
      ],
      tags: ["墨刀", "UI/UX", "原型设计"],
      image: "/project-wechat.gif",
      challenge: "在开发前可视化复杂的用户流程对于最小化返工至关重要。项目需要一个高保真原型，感觉像真实应用程序，以便与利益相关者和用户验证 UX 决策。",
      solution: {
        text: "使用墨刀，我创建了一个像素完美的交互原型。它涵盖了所有主要用户旅程，包括复杂的动画和状态转换，允许进行真实的用户测试和即时反馈。",
        features: [
          { title: "高保真", description: "在外观和感觉上与最终编码产品无法区分。", icon: "Smartphone" },
          { title: "复杂逻辑", description: "在原型中实现条件逻辑以模拟真实应用行为。", icon: "GitBranch" },
          { title: "快速迭代", description: "基于用户反馈会话实现每日设计更新。", icon: "Zap" }
        ]
      },
      results: [
        { text: "在编写任何代码之前验证了核心用户流程" },
        { text: "在测试期间识别并修复了 15+ 个可用性问题" },
        { text: "通过提供清晰的视觉规范加速了开发阶段" },
        { text: "通过真实演示获得了利益相关者的认可" }
      ]
    },
    {
      slug: "harmonyos-weather-app",
      title: "鸿蒙天气应用",
      category: "鸿蒙应用",
      description: "原生鸿蒙天气应用，具备实时预报、桌面小组件和为鸿蒙生态系统设计的流畅用户体验。",
      stats: [
        { label: "性能", value: "60 FPS" },
        { label: "应用大小", value: "<50MB" },
        { label: "API 延迟", value: "<100ms" }
      ],
      tags: ["鸿蒙OS", "ArkTS", "API 集成"],
      image: "/weather.gif",
      challenge: "为鸿蒙OS这样的新生态系统构建应用需要遵循特定的设计指南和性能约束。目标是创建一个轻量级、节能的天气应用，让用户感觉是系统原生的。",
      solution: {
        text: "我使用 ArkTS 开发了应用程序，针对鸿蒙OS的分布式架构进行了优化。应用具有简洁的 UI、原子化服务小组件和高效的后台数据获取，以最小化电池影响。",
        features: [
          { title: "原生性能", description: "使用 ArkTS 构建，实现 60fps 流畅动画和即时启动。", icon: "Zap" },
          { title: "服务小组件", description: "交互式桌面小组件，无需打开应用即可快速查看。", icon: "Layout" },
          { title: "跨设备", description: "在手机、平板和手表上无缝适配布局。", icon: "Smartphone" }
        ]
      },
      results: [
        { text: "成功部署原生鸿蒙OS应用程序" },
        { text: "掌握了 ArkTS 和分布式架构概念" },
        { text: "实现了高效的后台数据同步" },
        { text: "优化电池使用至每日 <1% 影响" }
      ]
    },
    {
      slug: "python-automation",
      title: "Maestra 字幕自动化与 AI 生成",
      category: "Python 自动化",
      description: "针对 Maestra 平台的高性能 Python 自动化工具。具备高 CPS 字幕切片、自动点击和 AI 驱动的内容重新生成功能。",
      stats: [
        { label: "处理速度", value: "高 CPS" },
        { label: "准确率", value: "95%" },
        { label: "AI 集成", value: "生成式AI" }
      ],
      tags: ["Python", "Selenium", "Maestra", "AI"],
      image: "/project-python.gif",
      challenge: "项目需要与 Maestra 网络平台进行精确和快速的交互来处理字幕处理任务。手动切片字幕和重新生成内容的过程极其耗时和重复。主要挑战包括需要高速点击（高 CPS）来高效导航界面、精确的字幕切片逻辑，以及集成 AI 工作流程来自动生成新的、上下文准确的句子来替换现有字幕。",
      solution: {
        text: "我开发了一个自定义 Python 自动化脚本，专门设计用于直接与 Maestra 网络界面交互。该解决方案利用高性能自动化库来模拟快速用户交互，并与生成式 AI 集成进行内容创建。",
        features: [
          { title: "高 CPS 自动化", description: "实现优化的点击算法以达到高每秒点击数（CPS），显著加速 UI 交互。", icon: "MousePointerClick" },
          { title: "字幕切片", description: "基于时间和内容要求精确切片和分段字幕的自动化逻辑。", icon: "Scissors" },
          { title: "AI 生成", description: "集成 AI 工作流程自动生成新句子，用新鲜的 AI 生成内容替换字幕。", icon: "Bot" }
        ]
      },
      results: [
        { text: "大幅减少了手动处理时间" },
        { text: "实现了快速 UI 导航的高 CPS 执行" },
        { text: "通过 AI 实现自动化内容重新生成" },
        { text: "与 Maestra 平台无缝集成" }
      ]
    }
  ]
};

// 为了保持向后兼容性，导出默认的英文版本
export const projects = projectsData.en;
