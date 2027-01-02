# CSL Community Portal · V0.2.0

华人性趣研究所（Chinese Sexuality Lab）的西雅图社区活动门户。短期用静态页面和现有第三方工具支持每两周左右一次的活动，长期独立规划自有平台，详见[路线图](docs/ROADMAP.md)。

## 本地运行

使用 Node.js 20.19+ 或 22.12+ 的受支持版本及 npm。运行 `npm install`、`npm run dev`。用 `npm run build` 执行 TypeScript 检查和生产构建，随后用 `npm run preview` 检查构建结果。

首页展示最近一场尚未结束的活动。`/events` 按时间展示活动，第四期永久地址为 `/events/004-polyamory`。静态托管需将非资源路径回退至 index.html，见 [Vercel 配置与历史验收](docs/DEPLOYMENT.md)。组织者演示仍可通过 `/organizer` 访问，使用独立示例数据，不管理真实活动。

## 新增与维护活动

1. 在 [src/data/events.ts](src/data/events.ts) 的 publicEvents 数组复制一条记录，设置唯一 id（如 005）和永久 slug。替换中英文标题、介绍、参与方式、嘉宾、议程、形式、地点及容量。地点确认后改 locationConfirmed 为 true。只发布已确认可公开的资料。
2. startAt 和 endAt 使用带 UTC 偏移的 ISO 时间，timezone 使用 IANA 名称。注意西雅图冬季 -08:00、夏季 -07:00。registrationDeadline 只填 YYYY-MM-DD，页面仅展示日期。
3. 在 resources 中修改 registration 项的 url、provider 和 title。只使用面向参与者的公开链接。第四期报名与问卷共用同一份 Google Forms。网站不接收提交、不读取回答、不统计人数。禁止提交参与者信息、回应表格或管理链接到仓库。
4. 组织者在表单端控制实际收件，同时将 registrationStatus 改为 open 或 closed 并重新部署。关闭网站入口不会关闭外部表单。活动结束后浏览器按 endAt 自动归档，隐藏报名入口。保留记录及 slug 即可维持原网址。
5. 构建后检查首页、列表、详情直达与刷新、手机布局及外链目标。通过 PR 审阅后再发布。

另见[产品方向](docs/PRODUCT.md)与[版本记录](CHANGELOG.md)。
