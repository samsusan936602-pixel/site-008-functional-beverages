# Vaylen Commerce 部署与邮件交接

公司：VAYLEN COMMERCE LLC  
网站：https://vaylencommerce.com  
企业地址：10808 S RIVER FRONT PKWY STE 333, SOUTH JORDAN, UT 84095, United States  
客服：support@vaylencommerce.com

## 邮件配置

收信：support@vaylencommerce.com → Cloudflare Email Routing → conniesclng@gmail.com。目标 Gmail 已验证，规则已启用。Catch-all 未启用。

发信：Gmail 自定义别名 → Brevo SMTP → 收件人。Brevo 域名 verified=true、authenticated=true；support 发件人 active=true；SMTP enabled=true。

| SMTP 项目 | 值 |
|---|---|
| 服务器 | smtp-relay.brevo.com |
| 端口 | 587 |
| 加密 | TLS / STARTTLS |
| 用户名 | b95163001@smtp-brevo.com |
| 密码 | 在 Brevo → SMTP & API → SMTP 中生成/查看专用 SMTP key；不可使用 API key |
| 发信地址 | support@vaylencommerce.com |
| 显示名称 | Vaylen Commerce Support |

### Gmail 操作

1. 登录 conniesclng@gmail.com，打开设置 → 查看所有设置 → 账户和导入。
2. 在“用这个地址发送邮件 / Send mail as”点击“添加其他电子邮件地址”。
3. 填写显示名称及 support@vaylencommerce.com；作为自己公司的发信身份，可勾选“视为别名”。
4. 填入上表 SMTP 服务器、端口、用户名和专用 SMTP key，选择 TLS。
5. 到 Gmail 收件箱查收转发来的别名确认邮件，点击验证链接或输入验证码。
6. 按需要将 support 设为默认发信地址，并选择“从邮件发送到的同一地址回复”。
7. 发一封邮件到独立的外部邮箱，再从该邮箱回复 support，检查双向投递。Gmail“显示原始邮件”查看 SPF、DKIM、DMARC PASS。

不要用目标 Gmail 给自身转发地址发信作为唯一收信测试，Gmail 可能对同一封邮件去重。没有读取 Gmail 或代填 SMTP 密码，也尚未验证真实邮件头或收件箱投递结果。

## DNS

完整精确记录（含 Cloudflare 长 DKIM 公钥）见同目录 dns-records.csv。记录均为 TTL Auto；只有网站 A 与 www CNAME 开启代理，邮件记录均为 DNS only。

| 类型 | 名称 | 值 | MX 优先级 |
|---|---|---|---|
| A | @ | 47.90.153.25 | |
| CNAME | www | vaylencommerce.com | |
| MX | @ | route3.mx.cloudflare.net | 50 |
| MX | @ | route2.mx.cloudflare.net | 55 |
| MX | @ | route1.mx.cloudflare.net | 80 |
| TXT | @ | v=spf1 include:_spf.mx.cloudflare.net ~all | |
| TXT | cf2024-1._domainkey | Cloudflare 生成的完整公钥，见 CSV | |
| CNAME | brevo1._domainkey | b1.vaylencommerce-com.dkim.brevo.com | |
| CNAME | brevo2._domainkey | b2.vaylencommerce-com.dkim.brevo.com | |
| TXT | @ | brevo-code:cb8f4d64e577fede6e180fd85d740bf6 | |
| TXT | _dmarc | v=DMARC1; p=none; rua=mailto:rua@dmarc.brevo.com | |

Brevo 常规发信使用其基础设施处理信封发件人的 SPF，无需添加第二条根域 SPF 或 Brevo MX。DMARC 当前采用监测策略；应在实际邮件头通过及所有发信来源梳理后再收紧。

## 爬虫

Cloudflare fight_mode=false、ai_bots_protection=disabled、is_robots_txt_managed=false、browser_check=off。网站公开页面允许抓取；购物车、结账、API 等非公开内容不纳入收录。抓取通畅不保证搜索引擎或 AI 服务收录。

## 部署架构

- Alibaba Cloud 实例：47.90.153.25。
- 独立用户：vaylen。
- 服务：vaylencommerce.service；127.0.0.1:3208。
- Nginx：/etc/nginx/conf.d/vaylencommerce.conf。
- 发布目录：/var/www/vaylencommerce/releases；current 指向生效版本。
- Node：/opt/vaylen/node-v22.23.2-linux-x64/bin/node。
- HTTPS：Let's Encrypt；初始证书到期 2026-12-13，certbot-renew.timer 自动续期，续期后 reload nginx。
- Cloudflare SSL/TLS：Full (strict)。
- 初始 Nginx 备份：/var/backups/vaylencommerce/nginx-before-20260914。
- 运维命令：systemctl status vaylencommerce；journalctl -u vaylencommerce -n 100；nginx -t。
- 回滚：保留原发布目录，将 current 链接切回已验证版本后重启本服务；Nginx 改动先 nginx -t 后 reload，不停止其他站点。

## 业务边界

按用户确认，保留联系信息 → 配送 → 订单核对流程，正式支付服务后续接入。目前不会创建订单、扣款或收集银行卡资料；填写的结账信息仅保留在当前页面内存中。

当前商品来源与清理说明见 nextjs/CATALOG-PROVENANCE.md。历史商品快照不能证明本公司的采购、销售授权、实时库存或当前价格；正式接入支付前须接入真实库存/履约来源。模拟注册、假下单、假联系表单成功、假订阅优惠及未经证实的评价与成分信息已清理。

个人住址、SSN、DOB、EIN 和访问密钥不进入公开站点或交接文档。

## 已运行的验证

- 六项购物车、结账与目录回归测试通过。
- TypeScript 与 ESLint 检查通过。
- Next.js 15.5.25、React 19.2.8；npm audit 全依赖及生产依赖均为 0 已知漏洞。
- Google 公共 DNS 返回网站、MX、SPF、两个 Brevo DKIM、Cloudflare DKIM、验证 TXT 与 DMARC 记录。
- 独立内容与代码复核通过；目录剩余 175 个商品。


## 上线验收

2026-09-14 上线版本：20260914-01。Linux 生产构建退出码 0，175 个商品详情页，发布包 SHA-256：2430452d83eca500a9ed765d93e455605e5dc69652700dd2c4acf77ed50a624f。

源站 TLS 和 Cloudflare 公网首页均返回 200。/shop、/contact、/about、/robots.txt、/sitemap.xml、/api/products 返回 200。HTTP 和 HTTPS www 均 301 到 HTTPS 主域。Googlebot、GPTBot、ClaudeBot 用户代理访问均 200；此项是抓取访问测试，不是实际收录证明。

服务已设置开机启动；Nginx、qelora、trevonmerchants、vaylencommerce 均 active。

浏览器验收：桌面首页图片加载正常、无页面脚本错误。390px 手机结账无横向溢出；加入 Bombshells 后数量 1、小计 $29.99，联系→配送→核对流程正常，返回保留配送字段。核对页 Payment unavailable 禁用，无银行卡输入框；测试未产生服务端订单或邮件。

## 后续更新：浏览器本地账户与支付页

按用户新增要求补回本地注册、登录、退出和删除功能（无服务端账户）；支付扩展为联系→配送→核对→选择方式四步，付款仍未启用。详细边界和存储方式见 LOCAL-ACCOUNTS-zh.md。本节取代此前“账户不可用”的描述，邮件和 DNS 配置不变。
