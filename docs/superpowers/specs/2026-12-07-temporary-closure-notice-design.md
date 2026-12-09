# 暫停營業公告 — 設計 Spec

**日期**：2026-12-07
**目標**：公告本店自 2026-12-06 起暫停營業，恢復日期未定。
**自動下架日**：無。恢復營業時手動把開關關掉。

## 背景

店家自 2026-12-06 起暫停營業，恢復日期尚未確定。需求不只是「首頁加一條公告」——
網站上有十餘處仍在宣告營業時間與引導下單，客人可能在沒看到公告的情況下撲空或下單。

特別是 `json-ld.tsx` 對 Google 宣告的 `openingHoursSpecification`：只加跑馬燈的話，
Google 搜尋結果仍會顯示「營業中」。

## 範圍

**做：**
- 新增 `lib/closure.ts`：一個 `CLOSURE_ACTIVE` 開關 + 三語文案單一來源
- 新增 `AnnouncementMarquee` 元件，放在首頁 `<Hero />` 之上
- 全站營業時間顯示處改為「暫停營業中／恢復日期另行公告」
- 全站訂餐入口灰掉停用（不移除，避免客人以為網站壞了）
- JSON-LD 兩處 `openingHoursSpecification` 在休業期間不輸出
- `llms.txt`、FAQ（三語）更新為暫停營業說法

**不做（YAGNI）：**
- 不做關閉按鈕、不寫 cookie 記憶
- 不做自動下架日（沒有確定的恢復日期）
- 不做後台可編輯（直接寫在 `lib/closure.ts`）
- 不改 `translations.ts` 的營業時間 key（休業期間不經過它們，恢復時自動回來）

## 方案

考慮過三種做法：

| 方案 | 內容 | 取捨 |
|---|---|---|
| **A. 休息模式開關**（採用）| 單一 `CLOSURE_ACTIVE` 控制全站 | 要碰十餘個檔案，但恢復營業只需改一行 |
| B. 直接改各處文字 | 把營業時間字串直接換掉 | 現在快，恢復時要逐處改回且容易漏（`llms.txt`、FAQ 這類看不見的尤其危險）|
| C. 只加跑馬燈 | 其他都不動 | 客人在聯絡頁看到營業時間照樣會來；Google 仍顯示營業中 |

採用 A。理由：恢復日期未定，代表恢復是未來某天臨時決定的，那時候越省事越不會出錯。
與既有的 `UBER_ENABLED` 開關同一套路，維護心智模型一致。

## 架構

### 新檔案

`lib/closure.ts`
- `CLOSURE_ACTIVE: boolean` — 總開關
- `closureCopy: Record<'zh'|'en'|'es', ClosureCopy>` — 四段文案：
  `marquee`（跑馬燈全文）、`hoursTitle`（暫停營業中）、
  `hoursNote`（恢復日期另行公告）、`orderPaused`（暫停接單）
- `getClosureCopy(language)` — 取文案，未知語言退回英文

`components/announcement-marquee.tsx`
- `'use client'`（需 i18n context）
- `CLOSURE_ACTIVE` 為 false 時 `return null`
- 磚紅底（`bg-brick`）+ 米白字（`text-cream`），與鄉村格紋風一致
- 無障礙：`role="status"` + `aria-live="polite"`，第二份文字 `aria-hidden`
- 動畫：CSS-only，渲染兩份文字滾動 `translateX(0 → -50%)` 無縫接續；
  hover 暫停；`prefers-reduced-motion: reduce` 時改為靜態置中並允許換行

### 修改檔案

| 檔案 | 改動 |
|---|---|
| `app/globals.css` | 新增 `@keyframes marquee-scroll` 與 `.marquee-track` / `.marquee-item` |
| `app/page.tsx` | 插入 `<AnnouncementMarquee />` 於 `<Hero />` 之上 |
| `components/hero.tsx` | 「DoorDash 外送」鈕 → 半透明灰「暫停接單」 |
| `components/header.tsx` | 桌機＋手機兩處 CTA → 灰色停用 |
| `components/order-button.tsx` | 休業時整顆按鈕 `disabled` + 灰底 |
| `components/footer.tsx` | 營業時間兩行 → 暫停營業中／恢復日期另行公告 |
| `components/contact.tsx` | 同上 |
| `components/visit-us.tsx` | 同上 |
| `components/menu-full.tsx` | 兩處營業時間 |
| `app/products/products-grid.tsx` | 一處營業時間 |
| `app/blog/.../post-client.tsx` | 文末店家資訊營業時間 |
| `app/contact/layout.tsx` | SEO description + OG description（Google 摘要會顯示）|
| `components/json-ld.tsx` | 兩處 `openingHoursSpecification` 改為條件展開 |
| `public/llms.txt` | 加 Status 行；Hours / Delivery / Pickup 標註暫停 |
| `app/faq/faqs.ts` | 營業時間與外送兩題，zh/en/es 共六段 |

## 恢復營業時怎麼做

1. `lib/closure.ts` 的 `CLOSURE_ACTIVE` 改成 `false` — 以上除最後兩項外全部自動恢復
2. 手動改回 `public/llms.txt` 與 `app/faq/faqs.ts`（不受開關控制，因為是靜態文案）
3. 刪掉首頁的 `<AnnouncementMarquee />`（或留著，開關關了就不顯示）

## 站外（不在本 repo，由店家自行處理）

- Google Business Profile 設「暫時歇業」— 搜尋結果的營業狀態吃這個，不是網站
- Square 自取訂餐站 `order.taiwanwayny.com`
- DoorDash 商店

（2026-12-07 店家回報三項均已處理完畢。）

## 驗證

- `bun run build` 通過
- `tsc --noEmit`、ESLint 無錯
- dev server 實測 `/`、`/menu`、`/contact`、`/products`、`/faq`、部落格文章頁：
  可點的外送連結 0 個、營業時間全部改為暫停營業說法、首頁 JSON-LD 無 `openingHoursSpecification`
- 三語（zh/en/es）均實測文案正確
- 桌機與 375px 手機版實測；跑馬燈滾動與 `prefers-reduced-motion` 靜態降級兩條路徑都驗證過
