# Vercel Demo 部署与验收

## 部署配置

使用 GitHub 仓库 `wuxuanyi27/csl-community-portal` 的 `main` 作为 Vercel Production Branch。导入已有仓库，Root Directory 保持仓库根目录。Vite 使用 `npm run build` 执行 TypeScript 类型检查及生产构建，输出至 `dist/`。环境变量留空。`vercel.json` 将直达和刷新子路由的请求重写至 `index.html`，由 React Router 渲染相应页面。

## V0.2.0 活动验收

- 从功能分支的 Vercel Preview 打开首页、活动列表和 `/events/004-polyamory`，刷新详情页验证静态回退。
- 在 320、390 和 1440 px 检查首页、列表和详情。390 × 844 首屏应完整显示主报名按钮，时间、人数与截止日期应在按钮前。
- 模拟活动时区的截止日当天、次日及活动结束状态。关闭报名后永久详情 URL 仍可直达及刷新，结束后移入往期列表。
- 测试剪贴板成功和失败反馈，以及系统浏览器访问指引。核对既有 Google Forms 链接。表单接收状态、地点及报名确认方式由组织者发布前核实。
- 核实组织者原型可通过 `/organizer` 访问，公众导航以实际运营页面为主。以下 V0.1.0 验收记录为历史快照。

## 内部访问

内部体验使用 Vercel Authentication 的 All Deployments 范围覆盖预览和生产 URL。这是托管层访问控制。通过授权的组织者仍可在同一个 Demo 内切换公众门户和组织者工作台。

Vercel 公告说明所有套餐都可免费使用上述保护。Hobby 仅适用于个人或非商业用途，且每账号最多创建一个可分享链接。可分享链接允许持有者访问，应按访问凭证对待。Pro 的项目密码保护另收费，每项目每月 20 美元。此项目不要求购买套餐或域名。

Demo 使用示例数据。公众表单只接受预设选项，演示编辑和审核状态仅存于浏览器内存，刷新重置。GitHub 源码仍公开可见，部署保护只覆盖 Vercel URL。

- [Vite SPA 部署](https://vercel.com/docs/frameworks/frontend/vite)
- [生产环境免费访问保护](https://vercel.com/changelog/protect-production-deployments-for-free-on-every-plan)
- [Vercel 可分享链接](https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/sharable-links)
- [项目密码保护费用](https://vercel.com/changelog/password-protection-now-costs-20-per-project-per-month-on-pro)
- [Hobby 使用条款](https://vercel.com/legal/terms)

## 验收清单

- 确认 Vercel 部署关联 GitHub `main` 的目标提交，检查日志中的依赖安装、TypeScript 检查及 Vite 构建结果。
- 在桌面和移动端宽度打开首页、活动、内容与资源、匿名投稿、关于 CSL、加入我们、社区行为准则，以及工作台全部模块。
- 直接打开并刷新 `/events/talk-about-sex/register`、`/organizer/registrations` 与 `/organizer/events/talk-about-sex/edit`，确认路由可用。
- 操作模拟报名和投稿、编辑活动、审核报名，确认演示状态只在当前页面运行期间有效。
- 使用未登录会话访问生产域名并确认拦截，再用已授权会话确认页面可用。
- 查看 Vercel 项目的 Git 连接和生产分支追踪，确认 main 提交可触发部署。

## 生产验收 · 2026-12-21（太平洋时间）

正式地址为 https://cnsexlab.com。Vercel Production 部署 `CB5Tut8NuKoukY9VYucKhdUAhjT2` 显示 Ready，来源为 GitHub `main` 的 `9ca99f1a0990f3caeed221e58d3e4e8da20d2b01`。构建日志显示成功安装依赖，`tsc --noEmit && vite build` 成功，Vite 6.4.6 生成 `dist/`，Vercel 构建完成。日志有 npm 配置项 cache-dir 和 esbuild 安装脚本相关警告。

| 主机 | Vercel | HTTPS 请求结果 |
| --- | --- | --- |
| cnsexlab.com | Valid Configuration · Production | 200 |
| www.cnsexlab.com | Valid Configuration | 307 → 主站 → 200 |
| cnsexlab.org | Valid Configuration | 307 → 主站 → 200 |
| www.cnsexlab.org | Valid Configuration | 307 → 主站 → 200 |
| csl-community-portal.vercel.app | Production | 200 |

三条别名均以 `/events?acceptance=1` 请求验证，Location 精确为 `https://cnsexlab.com/events?acceptance=1`。跟随跳转成功到达 200，未观察到循环。`www.cnsexlab.org` 在后台早期显示 Generating SSL Certificate，后续该提示消失。`cnsexlab.org` 早期请求出现 TLS 握手或证书主机名错误，后续通过 HTTPS 并返回预期跳转。

Windows 首次探测无法访问证书吊销服务。随后用 `curl.exe --ssl-revoke-best-effort -sS -I -L --max-redirs 3 "<URL>"` 验证链与主机名并读取响应。严格的在线吊销查询及证书有效期明细待验证。

Cloudflare 记录由账号持有人确认，两个 zone 的 @ 和 www 均为 DNS only、TTL Auto 的 CNAME，指向 `d3506ab0c337794a.vercel-dns-017.com`。独立向 Google Public DNS 的 `https://dns.google/resolve?name=<hostname>&type=<type>` 查询确认两个 apex 的 A 记录、两个 www 的准确 CNAME 目标及目标 A 记录。样本返回 `64.29.17.1`、`216.198.79.1` 或 `64.29.17.65`、`216.198.79.65`。未发现最终 AAAA，两个 apex 的 NS 都为 `lakas.ns.cloudflare.com` 和 `nancy.ns.cloudflare.com`。直接向权威服务器查询及 TXT 检查待验证。

Chrome 直达并刷新 `/`、`/events/talk-about-sex/register`、`/organizer/registrations` 和 `/organizer/events/talk-about-sex/edit` 均成功。活动浏览、模拟报名、匿名投稿、组织者面板、活动编辑保存及刷新重置、模拟通过及拒绝均完成操作。在 390 × 844 视口完成活动浏览和报名，并进入组织者 Dashboard。报名完成页宽度和文档滚动宽度均为 390 px。

项目后台显示 Vercel Authentication 的范围为 Standard Protection。无凭证 HTTP 探测可访问主站及 `vercel.app` 项目域名，生产部署专属生成地址返回 302。该 302 的登录目标和已授权用户访问专属生成地址待验证。

本地 `git fetch` 无法写入 `.git/FETCH_HEAD`，本地历史同步待有元数据写权限的环境完成。
