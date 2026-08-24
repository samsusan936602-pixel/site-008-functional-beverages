# Site-008 Tonic — 交接文档

## 项目概述

**站点**: Site-008 Tonic — 功能性饮品 & 冲饮独立站
**框架**: Next.js 15 + React 19 + Tailwind v4 + Zustand 5 + Framer Motion 11
**目标市场**: 美国（仅美国境内发货）
**dev server**: `http://localhost:3208`（端口 3208）
**项目路径**: `D:\site-factory\sites\site-008-functional-beverages\nextjs\`

---

## 快速启动

```powershell
# 杀旧进程
Get-Process -Name "node" -ErrorAction SilentlyContinue | Where-Object { $_.CommandLine -like "*next*3208*" -or $_.CommandLine -like "*site-008*" } | Stop-Process -Force
# 清缓存启动
Remove-Item -LiteralPath "D:\site-factory\sites\site-008-functional-beverages\nextjs\.next" -Recurse -Force -ErrorAction SilentlyContinue
Start-Process -FilePath "node" -ArgumentList "node_modules/next/dist/bin/next","dev","-p","3208" -WindowStyle Hidden -WorkingDirectory "D:\site-factory\sites\site-008-functional-beverages\nextjs"
# 验证（首次编译需 60-90 秒）
Start-Sleep -Seconds 60
node -e "const http=require('http');const req=http.get({hostname:'127.0.0.1',port:3208,path:'/',timeout:120000},res=>{let d='';res.on('data',c=>d+=c);res.on('end',()=>{console.log('HOME:',res.statusCode);process.exit(0);})});req.on('timeout',()=>{console.log('TIMEOUT');req.destroy();process.exit(1);});req.on('error',e=>{console.log('ERROR:',e.message);process.exit(1);});"
```

---

## 当前站点状态

### 路由清单（27 路由，全部 HTTP 200）

| 路径 | 类型 | 说明 |
|------|------|------|
| `/` | 页面 | 首页（Diagonal Hero + Trust Bar + 横向滚动分类 + 精选产品 + Science band + Brand Story + Reviews + Newsletter） |
| `/shop` | 页面 | 商城页（分类过滤 + 排序 + pills） |
| `/shop?cat=xxx` | 页面 | 分类过滤 |
| `/product/[id]` | 页面 | 产品详情（JSON-LD + SKU + Specs + 变体选择 + 相关推荐 + notFound） |
| `/cart` | 页面 | 购物车 |
| `/checkout` | 页面 | 3步 demo 结账（Contact→Shipping→Review）+ guest checkout 提示 |
| `/search` | 页面 | 实时搜索 + 分类过滤 |
| `/login` | 页面 | 登录 |
| `/register` | 页面 | 注册 |
| `/account` | 页面 | 账户（购物车/订单/订阅） |
| `/about` | 页面 | 品牌故事（无虚构历史） |
| `/contact` | 页面 | 联系表单 |
| `/faq` | 页面 | FAQ（18题 + 8分类 + 手风琴交互） |
| `/serving-guide` | 页面 | 冲泡指南（6品类用量/时机/注意事项） |
| `/privacy` | 政策 | 19 条（CCPA+CPRA+COPPA+CAN-SPAM+数据泄露+第三方处理器+DNT+Sale定义+PCI） |
| `/terms` | 政策 | 29 条（仲裁+集体诉讼放弃+JAMS+FAA+责任上限+不可抗力+UGC+Severability+Waiver+Entire Agreement+Survival+Assignment） |
| `/refund` | 政策 | 10 条（部分退款+换货差价+取消订单+非退款项） |
| `/returns` | 政策 | 10 条（换货+退货标签+高价值$500+保险+损坏品48h） |
| `/shipping` | 政策 | 11 条（PO Box+APO/FPO+HI/AK+关税+延迟免责） |
| `/warranty` | 政策 | 10 条（1年+不可转让+付费维修+90天延长） |
| `/accessibility` | 政策 | 7 条（WCAG 2.1 AA + ADA） |
| `/cookie-policy` | 政策 | 8 条（独立 Cookie Policy） |
| `/prop65` | 政策 | 8 条（铅/镉披露 + 天然矿物质说明 + OEHHA链接） |
| `/api/products` | API | 产品列表（支持 id/sort/category/limit） |
| `/api/categories` | API | 分类列表（含产品计数） |
| `/api/search` | API | 全文搜索 |
| `/api/auth/login` | API | Mock 登录 |
| `/api/auth/register` | API | Mock 注册 |
| `/api/auth/logout` | API | Mock 登出 |
| `/sitemap.xml` | SEO | 动态 sitemap |
| `/robots.txt` | SEO | robots.txt |

### 产品数据
- **180 个真实产品**（6 分类 × 30，全部 Shopify CDN 图片）
  - electrolyte-hydration: 30
  - adaptogen-lattes: 30
  - collagen-beauty: 30
  - mushroom-wellness: 30
  - energy-performance: 30
  - gut-health: 30
- 全部含 SKU（TON-ELC-0001 格式）
- 全部含 Materials（按品类匹配）
- 全部含 Specs（5-6 项/产品）
- Variant 标题已替换 "Default Title" → "One Size" / 具体规格
- 0 个 Default Title / 0 个 Unsplash / reviewCount === reviews.length（全 0）
- 产品来源：Olipop + Poppi + Brez + Kencko + Vital Proteins + Ritual + Health-Ade + MudWTR（8个 Shopify 店铺）
- 12项质量门禁全部 PASS

### 设计系统
- **色调**: Navy #1B2845 + Copper #B87333 + Warm Off-White #F8F6F2
- **字体**: Bricolage Grotesque (display) + Hanken Grotesk (body) — 7站已用12种字体之外
- **CSS**: Tailwind v4 + CSS 变量 + `@theme inline` + `globals.css` + 30+ named classes
- **动画**: Framer Motion（RevealOnScroll + staggered + parallax band）
- **Hero**: Diagonal Split（Navy遮罩 + 右侧产品图列）— 与已有7站完全不同

### 购物车 & 结账
- **无需登录即可加购物车和结账**（游客完整流程）
- CartDrawer: 居中弹窗 + spring 动画 + Zustand persist
- Checkout: 3步 (Contact→Shipping→Review) + guest checkout 提示条 + demo notice
- ProductCard: quick-add 按钮 + Sold Out 状态 + h-full + flex-col + mt-auto
- Product Detail: 变体选择 + 数量 + 相关推荐（同分类4产品）

### Header
- sticky top-0 z-50
- 搜索栏（可展开）
- User 图标 → /account
- 购物车图标 + 数量 badge
- 移动菜单（含 Account 链接）

### Footer
- Newsletter 订阅表单（有成功反馈）
- 6 列布局：Brand / Shop / Support / Legal / Newsletter
- Support 列含 Serving Guide 链接
- Legal 列：Privacy, Cookie Policy, Terms, Refund, Prop 65, Do Not Sell My Info, Accessibility
- 底栏：版权 + 支付图标（Visa/Mastercard/AMEX/PayPal/ApplePay）

---

## 合规要点（美国 DTC 独立站）

### 政策页对标（112条总计）
| 政策页 | 条款数 | 关键内容 |
|--------|--------|----------|
| Terms | 29 | 仲裁(JAMS+FAA) / 集体诉讼放弃 / 责任上限 / 不可抗力 / UGC / 订阅 / Severability / Waiver / Entire Agreement / Survival / Assignment |
| Privacy | 19 | CCPA+CPRA / COPPA / CAN-SPAM / 数据泄露72h / 第三方处理器 / DNT信号 / Sale定义 / PCI财务信息 |
| Shipping | 11 | PO Box / APO-FPO / HI-AK附加费 / 关税 / 延迟免责 / 丢失包裹 |
| Returns | 10 | 7天窗口 / 换货流程 / 退货标签 / 高价值$500+保险 / 损坏品48h |
| Refund | 10 | 原路退回 / 部分退款 / 换货差价 / 取消订单 / 非退款项 |
| Warranty | 10 | 1年 / 不可转让 / 付费维修 / 90天延长 |
| Cookie | 8 | 4类必要cookie / 未来规划 / 浏览器管理 / CCPA |
| Prop 65 | 8 | 铅/镉披露 / 天然矿物质说明 / cGMP / OEHHA链接 |
| Accessibility | 7 | WCAG 2.1 AA / ADA / 已知限制 |

### 退货窗口
- **7 天**（在 config/site.ts 的 `returnsWindowDays` 统一定义）
- 全站同步：Returns / Refund / Terms / FAQ / Product Detail / Trust Strip

### Footer 必备链接
- "Do Not Sell My Info" → `/privacy#ccpa`
- "Prop 65 Warning" → `/prop65`
- "Cookie Policy" → `/cookie-policy`
- "Accessibility" → `/accessibility`

---

## 设计差异化声明（与已有7站对比）

| 维度 | 已有站点 | 本站 |
|------|---------|------|
| Hero | 006:全屏满铺 / 007:Z轴堆叠 | Diagonal Split (Navy遮罩+右侧产品图列) |
| 配色 | 007:Plum+Champagne / 006:Slate+Terracotta | Navy #1B2845 + Copper #B87333 |
| 字体 | 007:Cormorant+Figtree / 006:Sora+DM Sans | Bricolage Grotesque + Hanken Grotesk |
| 分类 | 007:Bento 3列 / 006:列表 | 横向滚动卡片 + bezel 嵌套 |
| 产品 | 007:4列网格 | 4列非对称 + 杂志式 |
| Section顺序 | 007:Hero→Trust→Cat→Feat→Guide→Brand→Story→News | Hero→Trust→Cat→Feat→Science→Story→Reviews→News |
| 卡片圆角 | 007:混合 / 006:直角 | 全圆角 (rounded-2xl) |
| 动画 | 007:RevealOnScroll+staggered | RevealOnScroll + staggered + parallax band |

---

## 关键文件路径

```
sites/site-008-functional-beverages/nextjs/
├── app/
│   ├── page.tsx                 # 首页（8区段 + NewsletterForm组件）
│   ├── layout.tsx               # 根布局（Bricolage Grotesque + Hanken Grotesk）
│   ├── globals.css              # 全局样式 + CSS变量 + @theme inline + 30+ named classes
│   ├── sitemap.ts / robots.ts
│   ├── icon.svg
│   ├── product/[id]/
│   │   ├── page.tsx             # Server Component (generateStaticParams + notFound + JSON-LD)
│   │   └── ProductDetailClient.tsx  # Client Component (变体选择 + 相关推荐)
│   ├── shop/page.tsx            # Suspense + useSearchParams
│   ├── cart/page.tsx
│   ├── checkout/page.tsx        # 3步 + guest checkout 提示
│   ├── search/page.tsx          # Suspense
│   ├── login/register/account/
│   ├── about/contact/faq/serving-guide/
│   ├── privacy/terms/refund/returns/shipping/warranty/
│   ├── accessibility/cookie-policy/prop65/
│   └── api/
│       ├── products/route.ts
│       ├── categories/route.ts
│       ├── search/route.ts
│       └── auth/{login,register,logout}/route.ts
├── components/
│   ├── layout/{Header,Footer,CookieBanner}.tsx
│   ├── product/ProductCard.tsx  # h-full + flex-col + mt-auto + Sold Out
│   ├── cart/CartDrawer.tsx      # 居中弹窗 + spring
│   ├── animations/RevealOnScroll.tsx
│   ├── ui/{Toast,button}.tsx
│   └── Reveal.tsx               # 兼容 shim
├── lib/
│   ├── data/products.ts         # 180产品数据（含SKU/Materials/Specs）
│   ├── api/{types,client}.ts
│   ├── store/{cart,ui,auth}.ts  # Zustand + persist
│   ├── format.ts / utils.ts
├── config/site.ts               # 品牌配置 + 分类 + 导航 + returnsWindowDays=7
├── fetch-products.cjs           # 产品抓取脚本（Round 1）
├── fetch-more.cjs               # 扩展抓取脚本（Round 2）
├── fetch-gut.cjs                # gut-health 补抓脚本（Round 3）
├── enrich-products.cjs          # 产品数据充实脚本（SKU/Materials/Specs）
├── check.cjs                    # 质量检查脚本（12项）
├── package.json / tsconfig.json / next.config.ts
├── postcss.config.mjs / eslint.config.mjs
└── SITE-PLAN.md
```

---

## 关键约束（15条）

1. 不使用 Unsplash 占位图 — 产品图全部 Shopify CDN
2. 不编造评价/评分/创始故事 — reviewCount === reviews.length
3. 退货窗口统一 7 天（config/site.ts 的 returnsWindowDays）
4. Footer 必须包含 "Do Not Sell My Info" + "Prop 65 Warning" 链接
5. Terms 必须包含仲裁条款（JAMS + FAA + 集体诉讼放弃）
6. 所有政策页必须有物理地址：500 Madison Ave, Suite 18, New York, NY 10022
7. 政策页之间必须有交叉引用链接
8. 品牌色：Navy #1B2845 + Copper #B87333，字体：Bricolage Grotesque + Hanken Grotesk
9. Header 用 sticky 不用 fixed
10. CartDrawer 居中弹窗（不用右侧滑出）
11. CookieBanner necessary-only 单按钮
12. Checkout demo 禁用 — 明确声明 "no payment processed"
13. ProductCard h-full + flex-col + mt-auto
14. 变体默认选 find(v=>v.available)
15. **购物车和结账不需要登录** — 游客可完整流程

---

## 建站教训

| 问题 | 原因 | 解决 |
|------|------|------|
| Shopify tags 字段类型不一致 | 部分店铺返回数组而非字符串 | `Array.isArray(raw.tags)` 检查 |
| npm install 超时/不完整 | 网络慢 + lockfile 冲突 | 从 site-007 复制 node_modules |
| 429 限速严重 | 多店铺连续请求 | 2.5s延迟 + 3次重试 + 16个备选店铺 |
| gut-health 仅10个产品 | 关键词匹配不够 | 从 health-ade.com 补抓20个 |
| energy-performance 仅3个 | 多数产品归入 electrolyte | mudwtr.com 132个产品中匹配到27个 |
| framer-motion 模块找不到 | npm install 不完整 | 删除 node_modules 重新安装 |
| scroll-snap-x 不是 Tailwind v4 内置 | Tailwind v4 class 体系变化 | globals.css 手动定义 |
| Header 重复 import Link | 编辑时误加 | 去重 |

---

## 已知问题 & 待办

### 待优化
1. **支付功能** — 当前为 demo 结账，需接入 Stripe/PayPal
2. **用户认证** — Mock API，需接入真实后端
3. **产品评价** — 数据结构已预留，但无实际评价数据
4. **Subscribe & Save** — FAQ 和政策页已提及，功能未实现
5. **Search API** — 当前为前端过滤，大数据量时需后端搜索

### 可选优化
- 产品图片 CDN 优化（next/image 配置）
- Google Search Console 提交 sitemap
- 社交媒体链接添加到 Footer
- 产品视频展示
- 会员/积分系统

---

## Codex 新对话提示词

```
你正在接手 Site-008 Tonic 功能性饮品独立站的后续开发工作。

## 项目位置
D:\site-factory\sites\site-008-functional-beverages\nextjs\

## 框架
Next.js 15 + React 19 + Tailwind v4 + Zustand 5 + Framer Motion 11

## 当前状态
- 27 路由全部 HTTP 200，构建通过
- 180 个真实产品（6分类×30），全部 Shopify CDN 图片
- 每个产品含 SKU + Materials + Specs + 变体规格
- 7天退货窗口（config/site.ts 的 returnsWindowDays）
- 美国市场，仅美国境内发货
- 政策页已对标头部 DTC 站（112条总计：Terms 29 / Privacy 19 / Shipping 11 / Returns 10 / Refund 10 / Warranty 10 / Cookie 8 / Prop65 8 / Accessibility 7）
- 仲裁/Prop65/CCPA/COPPA/CAN-SPAM 全部就位
- 设计：Navy #1B2845 + Copper #B87333 / Bricolage Grotesque + Hanken Grotesk / Diagonal Hero
- 购物车和结账不需要登录（游客可完整流程）

## dev server
端口 3208。启动前先杀旧进程：
Get-Process -Name "node" -ErrorAction SilentlyContinue | Where-Object { $_.CommandLine -like "*next*3208*" -or $_.CommandLine -like "*site-008*" } | Stop-Process -Force
Remove-Item -LiteralPath "D:\site-factory\sites\site-008-functional-beverages\nextjs\.next" -Recurse -Force -ErrorAction SilentlyContinue
Start-Process -FilePath "node" -ArgumentList "node_modules/next/dist/bin/next","dev","-p","3208" -WindowStyle Hidden -WorkingDirectory "D:\site-factory\sites\site-008-functional-beverages\nextjs"
首次编译需 60-90 秒。验证用 node http.get（不用 PowerShell Invoke-WebRequest，有代理问题）。

## 关键约束
1. 不使用 Unsplash 占位图 — 产品图全部 Shopify CDN
2. 不编造评价/评分/创始故事 — reviewCount === reviews.length
3. 退货窗口统一 7 天（config/site.ts 的 returnsWindowDays）
4. Footer 必须包含 "Do Not Sell My Info" + "Prop 65 Warning" 链接
5. Terms 必须包含仲裁条款（JAMS + FAA + 集体诉讼放弃）
6. 所有政策页必须有物理地址：500 Madison Ave, Suite 18, New York, NY 10022
7. 政策页之间必须有交叉引用链接
8. 品牌色：Navy #1B2845 + Copper #B87333，字体：Bricolage Grotesque + Hanken Grotesk
9. Header 用 sticky 不用 fixed
10. CartDrawer 居中弹窗（不用右侧滑出）
11. CookieBanner necessary-only 单按钮
12. Checkout demo 禁用 — 明确声明 "no payment processed"
13. ProductCard h-full + flex-col + mt-auto
14. 变体默认选 find(v=>v.available)
15. 购物车和结账不需要登录 — 游客可完整流程
16. 不用 output: 'export'；必须有 postcss.config.mjs
17. 验证 localhost 用 node http.get（不用 PowerShell，有代理问题）

## 交接文档
完整信息见 D:\site-factory\sites\site-008-functional-beverages\HANDOFF.md

## 待办优先级
1. 接入真实支付（Stripe/PayPal）
2. 接入真实用户认证后端
3. 产品评价系统
4. Subscribe & Save 订阅功能
5. Google Search Console 提交 sitemap
6. 产品图片 next/image 优化

## 工厂级文档
- D:\site-factory\FACTORY-HANDOFF.md — 工厂交接文档
- D:\site-factory\BUILD-STANDARDS.md — 建站标准
- D:\site-factory\AGENT-SYSTEM.md — Agent 架构
- D:\site-factory\ERROR-LOG.md — 60条错误教训
```
