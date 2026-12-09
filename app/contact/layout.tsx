import type { Metadata } from 'next'
import { CLOSURE_ACTIVE } from '@/lib/closure'

export const metadata: Metadata = {
  title: 'Hours, Location & Phone · Middletown NY',
  description: CLOSURE_ACTIVE
    ? '聯絡 TaiwanWay — 26 South St, Middletown, NY 10940。電話 845-381-1002。本店自 2026/12/6 起暫停營業，恢復日期另行公告。TaiwanWay is temporarily closed; reopening date to be announced.'
    : '聯絡 TaiwanWay — 26 South St, Middletown, NY 10940。電話 845-381-1002。營業時間：週一二三五六 11AM-7PM。Contact us for dine-in and takeout.',
  keywords: [
    'TaiwanWay address',
    'TaiwanWay phone',
    'Middletown NY restaurant hours',
    '26 South St Middletown',
    'Taiwanese restaurant phone number',
    'takeout Middletown NY',
    'dine-in Taiwanese Middletown',
    '845-381-1002',
    '台灣味 地址',
    '台灣味 電話',
  ],
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'TaiwanWay · Hours, Location & Phone in Middletown NY',
    description: CLOSURE_ACTIVE
      ? '26 South St, Middletown, NY 10940. Call 845-381-1002. Temporarily closed since December 6, 2026 — reopening date to be announced.'
      : '26 South St, Middletown, NY 10940. Call 845-381-1002. Open Mon/Tue/Wed/Fri/Sat 11AM-7PM.',
    url: '/contact',
    type: 'website',
    images: ['/images/og-cover.jpg'],
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
