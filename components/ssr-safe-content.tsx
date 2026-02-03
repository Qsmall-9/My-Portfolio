'use client'

import { useLanguage } from '@/contexts/language-context'
import { ClientOnly } from '@/components/client-only'

interface SSRSafeContentProps {
  enContent: string
  zhContent: string
  fallback?: string
  className?: string
  as?: keyof JSX.IntrinsicElements
}

export function SSRSafeContent({ 
  enContent, 
  zhContent, 
  fallback, 
  className,
  as: Component = 'span'
}: SSRSafeContentProps) {
  const { language, isHydrated } = useLanguage()
  
  return (
    <ClientOnly fallback={
      <Component className={className}>
        {fallback || enContent}
      </Component>
    }>
      <Component className={className}>
        {isHydrated ? (language === 'zh' ? zhContent : enContent) : enContent}
      </Component>
    </ClientOnly>
  )
}