'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, Globe, ChevronDown } from 'lucide-react'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/lib/i18n/language-context'
import { UBER_ENABLED, UBER_URL, DOORDASH_URL } from '@/components/order-button'
import { CLOSURE_ACTIVE, getClosureCopy } from '@/lib/closure'
import { cn } from '@/lib/utils'

const navItems = [
  { key: 'nav.home', href: '/' },
  { key: 'nav.menu', href: '/menu' },
  { key: 'nav.products', href: '/products' },
  { key: 'nav.faq', href: '/faq' },
  { key: 'nav.about', href: '/about' },
  { key: 'nav.contact', href: '/contact' },
] as const

const languages = [
  { code: 'zh', label: '中文' },
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Espanol' },
] as const


export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [orderOpen, setOrderOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { language, setLanguage, t } = useLanguage()

  const orderLabel = language === 'zh' ? '線上訂餐' : language === 'es' ? 'Pedir en línea' : 'Order Online'
  const closure = getClosureCopy(language)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // 新版 Hero 改為明亮米底，header 一律採淺色底＋深色文字，確保可讀
  const useDarkText = true

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-all duration-300 bg-cream/95 backdrop-blur-md',
        scrolled ? 'shadow-sm' : 'shadow-none'
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:bg-primary focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:font-body"
      >
        Skip to main content
      </a>
      <div className="mx-auto w-full max-w-screen-2xl px-4 md:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between md:grid md:h-16 md:grid-cols-[1fr_auto_1fr]">
          {/* 左：語言切換（桌機） */}
          <div className="hidden md:flex md:justify-self-start">
              {/* Language Switcher */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={cn(
                      'flex items-center gap-1.5 transition-colors duration-300',
                      useDarkText
                        ? 'text-foreground hover:text-primary'
                        : 'text-white hover:text-primary'
                    )}
                  >
                    <Globe className="h-4 w-4" />
                    <span className="text-sm font-medium">
                      {languages.find(l => l.code === language)?.label || '中文'}
                    </span>
                    <ChevronDown className="h-3 w-3" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {languages.map((lang) => (
                    <DropdownMenuItem
                      key={lang.code}
                      className={cn(
                        'cursor-pointer font-body',
                        language === lang.code && 'text-primary font-semibold'
                      )}
                      onClick={() => setLanguage(lang.code)}
                    >
                      {lang.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

          </div>

          {/* Logo — 橫式文字 logo（LOGO-B） */}
          <Link href="/" className="flex shrink-0 items-center md:justify-self-center" aria-label="TaiwanWay home">
            <Image
              src="/brand/logo-horizontal-trim.png"
              alt="TaiwanWay"
              width={2246}
              height={506}
              preload
              className="h-10 w-auto md:h-11"
            />
          </Link>

          {/* 右：點餐（桌機） */}
          <div className="hidden md:flex md:justify-self-end">
              {/* Order CTA — 暫停營業期間灰掉停用；營業時 Uber Eats 暫停中，只剩 DoorDash 直連 */}
              {CLOSURE_ACTIVE ? (
                <Button
                  disabled
                  className="bg-muted text-muted-foreground font-body font-semibold rounded-full px-5 flex items-center gap-1.5 cursor-not-allowed disabled:opacity-100"
                >
                  🛵 {closure.orderPaused}
                </Button>
              ) : !UBER_ENABLED ? (
                <Button
                  asChild
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-body font-semibold rounded-full px-5 flex items-center gap-1.5"
                >
                  <a href={DOORDASH_URL} target="_blank" rel="noopener noreferrer">
                    🛵 {orderLabel}
                  </a>
                </Button>
              ) : (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-body font-semibold rounded-full px-5 flex items-center gap-1.5">
                      🛵 {orderLabel}
                      <ChevronDown className="h-3.5 w-3.5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="min-w-[11rem]">
                    <DropdownMenuItem asChild className="cursor-pointer font-body font-medium">
                      <a href={UBER_URL} target="_blank" rel="noopener noreferrer">
                        <span className="mr-2 text-[#06C167]">●</span> Uber Eats
                      </a>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild className="cursor-pointer font-body font-medium">
                      <a href={DOORDASH_URL} target="_blank" rel="noopener noreferrer">
                        <span className="mr-2 text-[#FF3008]">●</span> DoorDash
                      </a>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center gap-2">
            {/* Mobile Language Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Switch language"
                  className={cn(
                    'transition-colors duration-300',
                    useDarkText ? 'text-foreground' : 'text-white'
                  )}
                >
                  <Globe className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {languages.map((lang) => (
                  <DropdownMenuItem
                    key={lang.code}
                    className={cn(
                      'cursor-pointer font-body',
                      language === lang.code && 'text-primary font-semibold'
                    )}
                    onClick={() => setLanguage(lang.code)}
                  >
                    {lang.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open navigation menu"
                  className={cn(
                    'transition-colors duration-300',
                    useDarkText ? 'text-foreground' : 'text-white'
                  )}
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-cream w-72">
                <nav className="flex flex-col gap-6 mt-8">
                  {navItems.map((item) => (
                    <Link
                      key={item.key}
                      href={item.href}
                      className="font-body font-medium text-lg text-foreground hover:text-primary transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      {t(item.key)}
                    </Link>
                  ))}
                  <div className="mt-4">
                    {CLOSURE_ACTIVE ? (
                      <Button
                        disabled
                        className="w-full bg-muted text-muted-foreground font-body font-semibold rounded-full flex items-center justify-center gap-1.5 cursor-not-allowed disabled:opacity-100"
                      >
                        🛵 {closure.orderPaused}
                      </Button>
                    ) : !UBER_ENABLED ? (
                      <Button
                        asChild
                        className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-body font-semibold rounded-full flex items-center justify-center gap-1.5"
                      >
                        <a
                          href={DOORDASH_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setIsOpen(false)}
                        >
                          🛵 {orderLabel}
                        </a>
                      </Button>
                    ) : (
                      <>
                    <Button
                      onClick={() => setOrderOpen(!orderOpen)}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-body font-semibold rounded-full flex items-center justify-center gap-1.5"
                    >
                      🛵 {orderLabel}
                      <ChevronDown className={cn('h-4 w-4 transition-transform', orderOpen && 'rotate-180')} />
                    </Button>
                    {orderOpen && (
                      <div className="mt-3 flex flex-col gap-2">
                        <a
                          href={UBER_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setIsOpen(false)}
                          className="flex items-center gap-2 rounded-full border border-primary/30 px-4 py-2.5 font-body text-sm font-medium text-foreground hover:bg-primary/[0.06]"
                        >
                          <span className="text-[#06C167]">●</span> Uber Eats
                        </a>
                        <a
                          href={DOORDASH_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setIsOpen(false)}
                          className="flex items-center gap-2 rounded-full border border-primary/30 px-4 py-2.5 font-body text-sm font-medium text-foreground hover:bg-primary/[0.06]"
                        >
                          <span className="text-[#FF3008]">●</span> DoorDash
                        </a>
                      </div>
                    )}
                      </>
                    )}
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>

          {/* Desktop Nav */}
          <nav className="hidden h-11 items-center justify-center gap-8 border-t border-primary/10 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={cn(
                  'font-body font-medium text-sm uppercase tracking-wider transition-colors duration-300 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary',
                  useDarkText ? 'text-foreground' : 'text-white'
                )}
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>

      </div>
    </header>
  )
}
