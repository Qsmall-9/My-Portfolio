'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/contexts/language-context'
import { ClientOnly } from '@/components/client-only'
import { Globe } from 'lucide-react'

function LanguageToggleContent() {
  const { language, setLanguage, isHydrated } = useLanguage()

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'zh' : 'en')
  }

  // 在水合完成前显示默认状态
  if (!isHydrated) {
    return (
      <Button
        variant="ghost"
        size="sm"
        className="text-slate-400 hover:text-slate-50 hover:bg-slate-800/50 transition-colors flex items-center gap-2 px-3 py-2"
        disabled
      >
        <Globe className="h-4 w-4" />
        <span className="text-sm font-medium">EN</span>
      </Button>
    )
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      className="text-slate-400 hover:text-slate-50 hover:bg-slate-800/50 transition-colors flex items-center gap-2 px-3 py-2"
    >
      <Globe className="h-4 w-4" />
      <span className="text-sm font-medium">
        {language === 'en' ? '中文' : 'EN'}
      </span>
    </Button>
  )
}

export function LanguageToggle() {
  return (
    <ClientOnly fallback={
      <Button
        variant="ghost"
        size="sm"
        className="text-slate-400 hover:text-slate-50 hover:bg-slate-800/50 transition-colors flex items-center gap-2 px-3 py-2"
        disabled
      >
        <Globe className="h-4 w-4" />
        <span className="text-sm font-medium">EN</span>
      </Button>
    }>
      <LanguageToggleContent />
    </ClientOnly>
  )
}