# CSL Community Portal

华人性趣研究所（Chinese Sexuality Lab）面向西雅图华人社区的活动运营平台。V0.2.0 支持真实活动展示、报名入口和往期归档。近期运营通过现有第三方工具交付，长期独立推进后端、数据库、用户和权限系统。

## 本地运行

需要 Node.js 20.19+ 或 22.12+ 的受支持版本及 npm。

```sh
npm install
npm run dev
```

打开终端显示的地址。公众门户位于 `/`，组织者原型通过 `/organizer` 访问。

```sh
npm run typecheck
npm run build
npm run preview
```

构建会先执行 TypeScript 类型检查，再生成 `dist/`。静态托管时，将非资源路径回退至 `index.html`，以支持 React Router 路由直达。

## Vercel Demo

Vercel 使用 GitHub 的 `main` 分支构建并部署静态站点。配置、访问保护和验收步骤见 [部署文档](docs/DEPLOYMENT.md)。

## 维护公开活动

- 在 [src/data/events.ts](src/data/events.ts) 的 `publicEvents` 新增活动。使用唯一编号和固定 slug，填写带 UTC 偏移的起止时间及 IANA 时区。旧活动的 slug 保持稳定。
- 在该活动的 `resources` 中维护 `registration` 的表单 URL。网页直接链接到表单，报名记录和讲座前问卷由 Google Forms 处理。
- 报名截止使用活动时区的日历日期。截止日当天仍显示入口，之后自动隐藏。提前关闭可将 `registrationStatus` 设为 `closed`。Google Forms 的接收状态由组织者独立维护。
- 到达 `endAt` 后，活动自动进入往期列表，原详情 URL 保留，报名入口关闭。也可继续保留已结束活动的公开配置用于归档。
- 后续可让 Google Sheets 维护结构化数据、Google Docs 维护活动介绍与回顾。目前通过 TypeScript 配置发布。

## 组织者 Demo

活动详情、模拟报名、匿名投稿、活动编辑和示例报名审核可操作。公众表单使用预设示例。工作台状态只在当前页面运行期间保存在内存，刷新后重置。公开活动由 `publicEvents` 独立提供。关于、加入我们、行为准则以及后台各模块都有独立入口，待实现功能在页面中标明。

- `src/layouts/` 放置两个独立布局。
- `src/pages/` 存放两端页面。
- `src/components/` 存放共享组件。
- `src/data/` 集中管理品牌文案、导航、示例数据与交互状态。后续数据接入可以从这里替换。
- `src/types.ts` 定义原型使用的类型，`src/styles.css` 集中管理 Tailwind 主题和样式。

产品边界见 [PRODUCT.md](docs/PRODUCT.md)，路线图见 [ROADMAP.md](docs/ROADMAP.md)，版本记录见 [CHANGELOG.md](CHANGELOG.md)。
