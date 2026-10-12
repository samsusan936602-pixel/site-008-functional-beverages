# Vaylen Commerce 支付部署交接 — 2026-09-28

## 当前结论

2026-09-30，经用户明确授权，已开启现有ZEN商户账户绑定的Authorize.Net网关：PAYMENTS_ENABLED=true，webhook=active。商户API复核为Vaylen Commerce LLC、Gateway ID 2873257、Live Mode、eCommerce/CNP、USD；网关测试回调再次HTTP 200。网站直接调用Authorize.Net；ZEN Token API Key不是当前通道的必需凭证，未将它发往未经确认的接口。ZEN与商户的商业绑定依据用户最初提供的架构说明，API独立确认的是商户身份和处理配置。

线上卡片表单、SDK和付款按钮已启用，测试订单服务端合计USD 13.94与页面一致。没有输入银行卡或提交付款；实际授权、capture、settlement和资金到账尚未测试。未提交测试订单已清除。

用户随后提供了新的 Signature Key，已按新值更新。密钥未写入代码仓库或前端；仅 API Login ID 与 Public Client Key 作为浏览器令牌化所必需的公开配置返回。

## 已核验

- 生产 API authenticateTestRequest 成功。
- 商户 Vaylen Commerce LLC，Gateway ID 2873257；isTestMode=false；marketTypes=eCommerce；productCodes=CNP；USD。
- 支持 Visa、Mastercard、American Express、Discover。未宣称 PayPal/Apple Pay 已接通。
- Public Client Key 与商户 API 返回值一致。
- 非扣款 Hosted Payment token 诊断成功；没有提交任何卡资料或收费交易。
- 网站采用用户附件末尾指定的自有付款表单：Accept.js 直接将卡信息发送给网关，本站仅接收一次性 opaqueData。没有嵌入式付款 iframe。
- 21 项回归测试通过；TypeScript、ESLint、production build 通过；生产依赖审计 0 已知漏洞。
- 生产健康检查 200；/checkout 200；/api/stripe/webhook 404。
- 正确自签 webhook 200，错误签名 401；无授权令牌的订单查询 404。
- 非法州缩写错误正确返回地址提示。价格由服务端商品数据计算，客户端传入 price 无效。
- 桌面/390px 手机自有卡表单正常加载，SDK 已加载，无横向溢出，客户可见文案没有 ZEN/Authorize.net/TSYS。网络面板仍可识别网关域名，不能承诺隐藏网络端点。
- 浏览器与脚本生成的未提交诊断订单已清除，没有生成成功订单或发送订单邮件。

## 历史回调阻塞证据（已解决，见当前结论）

Webhook ID：3e4bc8e6-4b12-4694-b854-42f89d2e8204。
URL：https://vaylencommerce.com/api/payments/webhook。
订阅 authcapture.created、void.created、refund.created、fraud.held、fraud.approved、fraud.declined 六类事件。

服务器运行进程读取到的 Signature Key 长度为 128，并与用户再次提供的值逐字节对应。重新写入、重启后重试仍失败。

网关请求确实抵达源站：带 X-ANET-Signature，长度 135、sha512 前缀、原始请求体 328 字节。独立 Python 探针在进入 Next.js 前比较原始请求体，十六进制解码和字面字符串编码均不匹配；没有记录签名值、完整请求体或密钥。诊断代理已撤销，恢复正式严格验签。

网关返回 PING_FAILED，网站返回 401。供网关支持查询的 correlation ID：4c7cc5e8-91e6-45e4-962f-aca4bb777ddc；另一次 a194bf26-2e5e-4d2b-a536-f454d488e4a6。

不能仅由此断言用户抄错了密钥；也可能涉及商户侧签名配置或测试回调行为。需由商户后台/网关支持确认该 Live 商户当前签名密钥与测试回调签名来源。不要绕过验签或把所有回调直接返回 200。

## 状态区分

| 阶段 | 结果 |
|---|---|
| Hosted token 创建（诊断） | 成功，无扣款，不是当前自有表单的支付 nonce |
| 自有付款框和 Accept.js 加载 | 成功 |
| Accept.js 卡片 nonce | 未测试，未输入卡资料 |
| 交易被授权 | 未测试 |
| capturedPendingSettlement | 未测试 |
| settled | 未测试 |
| 资金到账 | 未验证 |

## 架构与行为

- 服务端校验商品/规格/数量，合并相同规格；20 件/规格上限；30 个规格上限。USD、税 $0；标准运费 $7.95，满 $75 免运费。
- 175 个商品的规格按用户确认设为有库存。Collagen Gummies 单包装两种口味 $5.99，2-Pack Raspberry $7.99。
- 公司名称、企业地址与 support 邮箱沿用；联系电话 +1 (708) 634-6041。个人身份和税务编号不公开。
- SQLite 持久化订单与最小回调队列；订单状态由随机访问令牌保护，本地浏览器账户不充当服务端授权。
- 每单唯一 invoice，订单会话 15 分钟有效，原子提交锁防止相同订单重复扣款。网络超时保持待核验，不能直接重试扣款。
- 交易详情核验 invoice、transaction ID、金额与币种后才确认 capture/settlement。旧回调不能覆盖撤销/结算终态。
- 退款待结算与已结算分开；已撤销退款会重新核验原交易。结算失败是独立、不可直接重试付款的状态。
- 原始 body HMAC-SHA512，按 Signature Key 的字面 UTF-8 文本校验，不先做十六进制解码；无效签名拒绝。有效事件先持久化再返回 200，每分钟后台核验。
- 订单通知使用 Brevo 发往 support@vaylencommerce.com；失败不会改变支付状态。尚无真实已付款事件来验证通知。
- 结账 CSP 使用每请求 nonce，保护支付脚本加载；表单是自有表单，不能因此声称已获 PCI 认证。Merchant Interface 中 Processing Mode、额外必填字段、AFDS 仍需商户后台核对。

## 运维

- 当前版本：/var/www/vaylencommerce/releases/20260928-signature-fix。
- Build ID：pyxjkt0gKWCCk6Vf00FOa。
- 应用包 SHA256：fce0bdfa77d42480b507735070d97cb2d374b0e4937c2dfbcb03e091358a02af。
- 应用服务：vaylencommerce.service，127.0.0.1:3208。
- 密钥：/etc/vaylencommerce.env，root 600。
- 数据目录：/var/lib/vaylencommerce，vaylen 700；orders.sqlite 600。
- 事件日志：/var/lib/vaylencommerce/payment-events.ndjson，600；不保存 PAN、CVV、原始交易响应或支付令牌。
- 核验后台：vaylen-payments.timer / vaylen-payments.service；代码 /opt/vaylen/payment-worker.py。
- Nginx 对提交付款限速，并仅信任 Cloudflare 官方网段的真实客户端 IP。
- 备份：/var/backups/vaylencommerce/payments-20260928；原 20260914-02 版本保留。
- 回滚：current 指回已知版本后重启应用；不要删除订单数据库。先关闭付款，再操作版本回滚。
- 已使用仅允许当前部署 IP 的临时服务器侧 SSH 链，并设置 30 分钟自动清理兜底。完成后主动清除。没有新增云安全组规则，也没有云账号权限管理云白名单。

## 正式启用前

1. 让真实网关回调验签成功，核对上面的关联 ID；无需为排查而绕过验证。
2. 确认商户后台 Processing Mode、Payment Form 必填字段和 AFDS。
3. 将已注册 webhook 改为 active，再打开 PAYMENTS_ENABLED 并重启应用。
4. 商户自行进行受控真实付款，分别检查授权、待结算、结算与到账；代理没有获授权提交客户卡片。

## 新签名密钥验收记录

新密钥未写入仓库或前端。独立探针显示 literal/upper HMAC 匹配，hex-decoded 与 lowercase 不匹配；因此保留密钥文本的大小写，只有签名摘要忽略大小写。修正后的12项支付回归测试通过，生产构建成功。17:41 网关来源 198.241.206.38 的真实测试POST返回200；伪造签名仍401。测试回调事件和未提交测试订单已清理，未发送订单通知或进行扣款。临时诊断代理和SSH规则已撤销。

正式启用前第1项（回调验签）已完成；当前须遵守用户要求，等待ZEN Token API Key及接口用途核对，再启用真实付费。


## 2026-09-30 开启记录

Webhook ID 3e4bc8e6-4b12-4694-b854-42f89d2e8204 已active，付款开关true。环境配置备份 /etc/vaylencommerce.env.before-enable-20260930。若需停止新付款，将PAYMENTS_ENABLED设为false并重启vaylencommerce；通常保留webhook和核验worker以继续处理既有交易。旧章节中等待ZEN密钥、inactive和付款关闭均为历史状态，以本节及当前结论为准。


## 2026-09-30 反馈复核补丁

已部署20260930-feedback-audit版本。补齐结算首次确认通知并防重复、明确字段失败与未知结果、在后台恢复后清除旧错误、报价未就绪时禁止付款。付款与webhook均保持开启。28项测试通过，完整检查与仍需人工/真实交易验证的边界见 FINAL-AUDIT-20260930-zh.md。
