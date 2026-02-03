import { Bot, Zap, Smartphone, Code2, Database, Cloud, Github, Linkedin, Mail, ArrowRight, CheckCircle2, TrendingUp, MousePointerClick, Scissors, Brain, MessageSquare, Layers, Shield } from "lucide-react"

export const projects = [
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
];
