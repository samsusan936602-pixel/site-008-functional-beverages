# 2026-10-09 商品下架与调价

已按支付处理商限制移除目录中识别到的肽类、胶原及相关明胶商品。明胶等相关商品按保守范围下架，不以修改名称或隐藏成分代替移除。已付款历史订单不删除。

商品数：175 → 149；移除26款；调价8款。

## 调价（USD）

| 商品 | 原价 | 新价 |
|---|---:|---:|
| Original Latte Stick Packs - 6 Pack | $68.70 | $79.99 |
| Original Stick Packs - 6 Pack | $68.70 | $74.99 |
| Coffee (30 Serving) | $50.00 | $74.99 |
| Coffee Starter Kit | $60.00 | $79.99 |
| Mushroom Boost (90 serving) | $50.00 | $79.99 |
| Ginger-Lemon Kombucha in Cans (24 pack) | $69.95 | $74.99 |
| Pink Lady Apple® in Cans (24pack) | $69.95 | $77.99 |
| Bubbly Besties Variety Pack in Cans (24 pack) | $69.95 | $79.99 |

所有选中商品的展示价与规格价同步更新。标准运费和税费规则不变。

## 下架清单

- Strawberry Lemonade Collagen Peptides（10383557230776）
- Advanced Collagen Peptides + Creatine - Unflavored（10259122028728）
- Advanced Collagen Peptides + Creatine - Strawberry Lemon（10259122159800）
- Advanced Collagen Peptides + Colostrum + Prebiotic Fiber（10259121668280）
- Collagen Sparkling Water（10233359532216）
- Enhanced Collagen Complex（10184333885624）
- Active Complex - with FORTIGEL® & AquaLOX®（10070377595064）
- Beef Gelatin - Unflavored（10669820614）
- Chocolate Collagen Peptides（6784662044856）
- Chocolate Collagen Peptides Advanced - with Hyaluronic Acid & Vitamin C（9950286839992）
- Collagen Peptides - Unflavored（7275207983288）
- Cartilage Collagen - Capsules（10675061574）
- Collagen Gummies（6588016623800）
- Collagen Peptides - Capsules（6169020793016）
- Collagen Peptides Advanced - with Hyaluronic Acid & Vitamin C（10668353350）
- Collagen Peptides Beauty Edition**（9238634594488）
- Vanilla Collagen Peptides Advanced - with Hyaluronic Acid & Vitamin C（9961191538872）
- Ice Pop Collagen Peptides - Limited Edition（9946312048824）
- Strawberry Lemon Collagen Peptides Advanced - with Hyaluronic Acid & Vitamin C（9884009660600）
- Original Collagen Creamer（9209227804856）
- Mocha Collagen Creamer（9209228689592）
- Lemon Collagen Peptides（7159832248504）
- Skin Hydration & Antioxidant Support - Unflavored（7090670928056）
- Bone & Joint Support - Unflavored（7090674139320）
- Vanilla Collagen Peptides（10674596550）
- Matcha Collagen（4672311820348）

## 购买阻断

- 公开目录、搜索、分类、首页推荐和站点地图中移除。
- 旧商品详情URL应返回404。
- 旧购物车自动清理下架商品、同步新价格。
- 新结账与已有未付款会话在提交付款前都按当前目录验证；失效会话不向网关提交交易。
- 已付款订单、退款记录和审计日志保留。

## 上线验证

已部署 /var/www/vaylencommerce/releases/20261009-catalog-update；Build ID：_ck33h5QbGVKHb4_EMWMH。

32项测试、类型检查、静态检查及生产构建通过。公开API返回149款商品；26个旧详情URL全部404；Peptides/Collagen/VERISOL/FORTIGEL搜索结果均为空；sitemap不包含下架ID；8款商品及其全部规格价格正确。创建结账时客户端低价被忽略，服务端合计按$79.99计算；下架商品创建结账返回400。未提交测试订单已清除，未发起扣款。

隔离浏览器中的旧购物车从2件商品自动更新为1件，下架商品被移除，Coffee Starter Kit从$60.00更新到$79.99。手机首页无横向溢出、无破损图片或肽类宣传文案。

付款开关仍开启，运费、税费、回调及邮件配置未修改。部署前环境/订单备份保留于 /var/backups/vaylencommerce/20261009-catalog-update；临时服务器SSH白名单已撤销。回滚旧商品版本会重新暴露下架产品，因此如需回滚应先关闭付款并保留此次下架策略。
