# SITE-008 — Functional Beverages & Drink Mixes

## 品牌定位

- **品牌名**: Tonic
- **域名**: tonic.shop
- **目标受众**: 25-45岁健康意识强的都市专业人士，年收入$60k+，关注功能性营养、运动恢复、日常保健
- **品牌调性**: 精密、温暖、科学、触觉
- **竞品参考**: Liquid Death, LMNT, Recess, Olipop, AG1

## 分类定义 (6分类)

| slug | name | description | 目标产品数 |
|------|------|-------------|-----------|
| electrolyte-hydration | Electrolyte & Hydration | Mineral-rich hydration powders and tablets | 30 |
| adaptogen-lattes | Adaptogen Lattes | Stress-supporting adaptogen drink mixes and blends | 25 |
| collagen-beauty | Collagen & Beauty Drinks | Collagen peptides, beauty-boosting drink powders | 25 |
| mushroom-wellness | Mushroom & Wellness Coffee | Functional mushroom blends and alternative brews | 25 |
| energy-performance | Energy & Performance | Clean-energy drink powders and pre-workout mixes | 25 |
| gut-health | Gut Health & Probiotics | Probiotic drinks, digestive support, and fiber mixes | 25 |

## 设计系统

### 配色: Navy + Copper (深蓝+铜色)
- Primary: Navy #1B2845
- Accent: Copper #B87333
- Background: Warm Off-White #F8F6F2
- Surface: #FFFFFF
- Text: #1B2845

### 字体 (未使用过)
- Display: Bricolage Grotesque (modern, bold, distinctive)
- Body: Hanken Grotesk (clean, readable)

### Hero布局: Diagonal Split
全宽对角线分割，左下Navy色块承载文字，右上产品图。与已有7站完全不同。

## 与已有站点的差异化声明

| 维度 | 已有站点用的 | 本站用什么 |
|------|------------|-----------|
| Hero | 004:左右分栏 / 006:全屏满铺 / 007:Z轴堆叠 | Diagonal Split (对角线分割) |
| 配色 | 006:Slate+Terracotta / 007:Plum+Champagne | Navy #1B2845 + Copper #B87333 |
| 字体 | 007:Cormorant+Figtree / 006:Sora+DM Sans | Bricolage Grotesque + Hanken Grotesk |
| 分类展示 | 007:Bento 3列 / 006:列表 | 横向滚动卡片 + 对角线背景 |
| 产品展示 | 007:4列网格 | 非对称大小 + 杂志式布局 |
| 卡片圆角 | 007:混合 / 006:直角 | 全圆角 (rounded-2xl) |
| 动画 | 007:RevealOnScroll+staggered | 视差滚动 + 手风琴展开 |
| Section顺序 | 007:Hero→Trust→Cat→Feat→Guide→Brand→Story→News | Hero→Trust→Cat→Feat→Science→Story→Reviews→News |

## Shopify 店铺备选 (7+)
1. liquiddeath.com
2. drinklmnd.com
3. drinkolipop.com
4. drinkpoppi.com
5. drinkrecess.com
6. piquehealth.com
7. drinkbrez.com
8. needed.com
9. ridgehouse.com
10. fourpointsbrewing.com

## 技术约束
- Next.js 15 + React 19 + Tailwind v4 + Zustand 5 + Framer Motion 11
- 字体: next/font/google (Bricolage Grotesque + Hanken Grotesk)
- Header: sticky top-0 z-50
- CartDrawer: 居中弹窗
- CookieBanner: necessary-only
- 退货窗口: 7天 (returnsWindowDays in config/site.ts)
- 美国市场，仅美国境内发货
- Prop 65 (食品接触品类)
- 仲裁条款 (JAMS + FAA + 集体诉讼放弃)
