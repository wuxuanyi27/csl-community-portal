# CSL Community Portal

华人性趣研究所（Chinese Sexuality Lab）面向西雅图华人社区的活动运营平台。V0.1.0 是可交互的纯前端原型，供组织者内部展示和讨论。

## 本地运行

需要 Node.js 20.19+ 或 22.12+ 的受支持版本及 npm。

```sh
npm install
npm run dev
```

打开终端显示的地址。公众门户位于 `/`，可通过顶部「组织者 Demo」进入 `/organizer`。

```sh
npm run build
npm run preview
```

构建会先执行 TypeScript 类型检查，再生成 `dist/`。静态托管时，将非资源路径回退至 `index.html`，以支持 React Router 路由直达。

## Vercel Demo

Vercel 使用 GitHub 的 `main` 分支构建并部署静态原型。配置、访问保护和验收步骤见 [部署文档](docs/DEPLOYMENT.md)。

## V0.1.0

活动详情、模拟报名、匿名投稿、活动编辑和示例报名审核可操作。公众表单使用预设示例。工作台状态只在当前页面运行期间保存在内存，刷新后重置。关于、加入我们、行为准则以及后台各模块都有独立入口，待实现功能在页面中标明。

- `src/layouts/` 放置两个独立布局。
- `src/pages/` 存放两端页面。
- `src/components/` 存放共享组件。
- `src/data/` 集中管理品牌文案、导航、示例数据与交互状态。后续数据接入可以从这里替换。
- `src/types.ts` 定义原型使用的类型，`src/styles.css` 集中管理 Tailwind 主题和样式。

产品边界见 [PRODUCT.md](docs/PRODUCT.md)，路线图见 [ROADMAP.md](docs/ROADMAP.md)，版本记录见 [CHANGELOG.md](CHANGELOG.md)。
