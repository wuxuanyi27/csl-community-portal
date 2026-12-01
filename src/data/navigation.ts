export const publicNav = [
  { path: '/', label: '首页' },
  { path: '/events', label: '活动' },
  { path: '/resources', label: '内容与资源' },
  { path: '/submit', label: '匿名投稿' },
  { path: '/about', label: '关于 CSL' },
]

export const modulePreviews = [
  { path: 'forms', label: '表单管理', detail: '预留报名、反馈、匿名投稿与志愿者招募共用的表单配置入口。' },
  { path: 'content', label: '内容管理', detail: '预留文章、活动回顾与资源的编辑和发布入口。' },
  { path: 'feedback', label: '投稿与反馈管理', detail: '预留匿名投稿与反馈的查阅入口。' },
  { path: 'volunteers', label: '志愿者招募管理', detail: '预留志愿者招募与申请管理入口。' },
  { path: 'safety', label: '安全与举报管理', detail: '预留举报处理和敏感信息授权入口。' },
  { path: 'settings', label: '网站设置', detail: '预留品牌、文案与网站配置入口。' },
]

export const consoleNav = [
  { path: '.', label: 'Dashboard' },
  { path: 'events', label: '活动管理' },
  { path: 'registrations', label: '报名管理' },
  ...modulePreviews.slice(0, -1),
  { path: 'permissions', label: '组织者与权限管理' },
  ...modulePreviews.slice(-1),
]
