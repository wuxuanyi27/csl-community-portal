# Vercel Demo 部署与验收

## 部署配置

使用 GitHub 仓库 `wuxuanyi27/csl-community-portal` 的 `main` 作为 Vercel Production Branch。导入已有仓库，Root Directory 保持仓库根目录。Vite 使用 `npm run build` 执行 TypeScript 类型检查及生产构建，输出至 `dist/`。环境变量留空。`vercel.json` 将直达和刷新子路由的请求重写至 `index.html`，由 React Router 渲染相应页面。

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

当前状态为已准备部署配置。部署地址、构建结果和浏览器验收在 Vercel 项目连接后记录。
