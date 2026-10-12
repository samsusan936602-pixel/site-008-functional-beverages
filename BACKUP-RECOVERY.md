# GitHub 备份与后续维护

备份日期：2026-10-12（Asia/Shanghai）。本次保存本地尚未提交的源码、商品数据、测试、部署脚本、历史验收资料及提供商配置快照。依赖、构建缓存和重复发布压缩包不属于源码备份，可重新生成。

仓库：https://github.com/samsusan936602-pixel/site-008-functional-beverages （私有）。本次快照上传 main。仓库提交是本地状态备份，不表示重新构建或重新部署已通过。

## 从 GitHub 调整

克隆仓库，在 nextjs 中执行 npm ci，然后运行 npm run dev 或 npm run build。修改后提交并推送 GitHub。当前仓库没有已确认的自动部署流程：推送代码后还需要构建、上传和发布到服务器。

部署脚本位于 ops；旧脚本含固定历史发布目录，不要直接执行来发布新版本。新发布应创建新版本目录，保留回滚版本，切换 current 链接并检查服务和页面。生产运行 Next.js standalone 输出，Node 路径见交接文档。

## 从服务器调整

历史部署记录：47.90.153.25，网站 https://vaylencommerce.com，项目 /var/www/vaylencommerce，发布版本位于 releases，current 指向生效版本。服务为 vaylencommerce，端口 127.0.0.1:3208。

服务器登录需要有效 SSH 身份。本次本机默认密钥及现有候选密钥均未能以 root 身份通过认证，因此未验证当前服务器目录、服务状态或源码完整性。历史构建目录可能存在，但 standalone 发布目录不保证包含完整可编辑源码；需要时以 GitHub 源码创建工作目录。修改服务器后也应将源码同步到 GitHub。

## 密钥和业务数据

本机 SSH 密钥保留在 C:\Users\app\.ssh，未上传仓库。项目内未发现环境密钥文件。历史记录中生产支付环境文件为 /etc/vaylencommerce.env（root 600），订单数据库为 /var/lib/vaylencommerce/orders.sqlite。它们保留在服务器，本次未读取、备份、删除或改动。GitHub 备份不能替代生产订单数据库备份。

本地项目清理后仅保留 _local-deployment 中的连接说明、备份提交号及清理记录。最新功能说明优先查看 ops/CATALOG-UPDATE-20261009-zh.md、ops/FINAL-AUDIT-20260930-zh.md、ops/PAYMENTS-HANDOFF-zh.md；根 HANDOFF.md 是较早历史资料。
