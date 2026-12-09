/**
 * 暫時休業開關 —— 2026-12-06 起暫停營業，恢復日期未定。
 *
 * 要恢復正常營業：把 CLOSURE_ACTIVE 改成 false 即可，全站一起恢復：
 *   - 首頁公告跑馬燈消失
 *   - 頁尾／聯絡頁／菜單頁／首頁 Visit Us 的營業時間恢復顯示
 *   - 線上訂餐按鈕恢復可點
 *   - JSON-LD 重新對 Google 宣告營業時間
 *
 * ⚠️ 不受這個開關控制、恢復營業時要另外手動改回的：
 *   - `public/llms.txt`（AI 檢索用，Hours 那行）
 *   - `app/faq/faqs.ts`（營業時間與外送兩題，zh/en/es 三語）
 *
 * ⚠️ 站外另有三處，不在這個 repo：Google Business Profile、
 *    Square 自取訂餐站 order.taiwanwayny.com、DoorDash 商店。
 */
export const CLOSURE_ACTIVE = true

type ClosureCopy = {
  /** 首頁跑馬燈完整公告 */
  marquee: string
  /** 取代營業時間的主標 */
  hoursTitle: string
  /** 取代營業時間的副標 */
  hoursNote: string
  /** 訂餐按鈕停用時的文字 */
  orderPaused: string
}

export const closureCopy: Record<'zh' | 'en' | 'es', ClosureCopy> = {
  zh: {
    marquee:
      '🇹🇼 公告｜本店自 12 月 6 日起暫停營業，恢復營業日期將另行公告。感謝您一直以來的支持，期待很快再與您相見。',
    hoursTitle: '暫停營業中',
    hoursNote: '恢復日期另行公告',
    orderPaused: '暫停接單',
  },
  en: {
    marquee:
      '🇹🇼 Notice: TaiwanWay has been temporarily closed since December 6. Our reopening date will be announced here. Thank you for your support — we look forward to welcoming you back.',
    hoursTitle: 'Temporarily closed',
    hoursNote: 'Reopening date to be announced',
    orderPaused: 'Ordering paused',
  },
  es: {
    marquee:
      '🇹🇼 Aviso: TaiwanWay está temporalmente cerrado desde el 6 de diciembre. Anunciaremos aquí la fecha de reapertura. Gracias por su apoyo — esperamos recibirle de nuevo pronto.',
    hoursTitle: 'Cerrado temporalmente',
    hoursNote: 'Fecha de reapertura por anunciar',
    orderPaused: 'Pedidos en pausa',
  },
}

/** 取得目前語言的休業文案；語言代碼不在三語內時退回英文 */
export function getClosureCopy(language: string): ClosureCopy {
  return closureCopy[(language as 'zh' | 'en' | 'es')] ?? closureCopy.en
}
