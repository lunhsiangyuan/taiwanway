'use client'

import { useLanguage } from '@/lib/i18n/language-context'
import { CLOSURE_ACTIVE, getClosureCopy } from '@/lib/closure'

/**
 * 首頁暫停營業公告跑馬燈。
 *
 * 由 `lib/closure.ts` 的 CLOSURE_ACTIVE 控制；恢復營業時改成 false 即整條消失。
 * 動畫是 CSS-only（見 globals.css 的 .marquee-track），
 * 使用者設定「減少動態效果」時自動改為靜態置中顯示。
 */
export function AnnouncementMarquee() {
  const { language } = useLanguage()

  if (!CLOSURE_ACTIVE) return null

  const text = getClosureCopy(language).marquee

  return (
    <div
      role="status"
      aria-live="polite"
      className="overflow-hidden bg-brick py-2.5 text-cream"
    >
      <div className="marquee-track">
        {/* 渲染兩份，滾動半個 track 就無縫接續；第二份對螢幕閱讀器隱藏 */}
        <span className="marquee-item font-body text-sm font-medium">{text}</span>
        <span className="marquee-item font-body text-sm font-medium" aria-hidden="true">
          {text}
        </span>
      </div>
    </div>
  )
}
