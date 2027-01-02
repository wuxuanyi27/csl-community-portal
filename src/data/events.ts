export interface EventResource {
  type: 'registration' | 'details' | 'recap' | 'materials' | 'feedback' | 'poll' | 'discussion'
  provider: string
  title: string
  url: string
}

export interface PublicEvent {
  id: string
  slug: string
  title: string
  titleEn: string
  startAt: string
  endAt: string
  timezone: string
  location: string
  locationConfirmed: boolean
  capacity: number
  registrationDeadline: string
  registrationStatus: 'open' | 'closed'
  format: string
  description: string
  participation: string
  positioning: string
  speakers: { name: string; role: string }[]
  topics: { title: string; points: string[] }[]
  resources?: EventResource[]
}

export const publicEvents: readonly PublicEvent[] = [
  {
    id: '004',
    slug: '004-polyamory',
    title: '了解与探索多元之恋',
    titleEn: 'Understanding & Exploring Polyamory',
    startAt: '2027-01-09T19:00:00-08:00',
    endAt: '2027-01-09T21:00:00-08:00',
    timezone: 'America/Los_Angeles',
    location: 'Amazon Sonic',
    locationConfirmed: false,
    capacity: 20,
    registrationDeadline: '2027-01-06',
    registrationStatus: 'open',
    format: '90 分钟主题讲座 + 30 分钟问答',
    description: '了解多元之恋的基础概念、常见迷思和关系议题，探索自己在亲密关系中重视的价值。',
    participation: '为保证充分的互动与交流空间，本次活动限 20 人参加，需提前报名并填写讲座前问卷。报名和问卷使用同一份 Google 表单。',
    positioning: '本次活动以心理教育与关系探索为主，适合对 Polyamory 感到好奇、正在探索非单偶关系、已有相关关系经验，或希望进一步理解亲密关系中自我与连接的参与者。活动平等看待不同的关系形式。',
    speakers: [{ name: 'Ivy Wang, LMFTA', role: '伴侣咨询师' }],
    topics: [
      { title: 'Introduction & Basic Concepts｜基础概念', points: [
        'Monogamy、Polyamory、Open Relationship 等不同关系形式简介',
        'Polyamory 中不同的关系结构与实践方式',
      ] },
      { title: 'From Assumptions to Curiosity｜从预设到好奇', points: [
        '关于 Polyamory 的社会预设与刻板印象',
        '互动案例：Mono-Poly Relationship Dynamics',
        '性别、社会经济地位、文化背景与权力动态对关系的影响',
      ] },
      { title: 'Beyond Myths: Why Polyamory?｜破除迷思与理解关系选择', points: [
        '关于 Polyamory 的常见误解',
        '人们选择多重亲密关系的不同动机',
      ] },
      { title: 'Common Relational Challenges｜多重亲密关系中的常见议题', points: [
        'Jealousy：嫉妒及其背后的情绪与需求',
        '时间、精力与情感资源的分配',
        'Boundaries、Rules & Agreements：边界、规则与关系协议',
        '社会污名与关系身份的披露',
      ] },
      { title: 'Differentiation｜自我分化与关系能力', points: [
        '什么是自我分化？为什么它在亲密关系中如此重要？',
        '觉察自己的感受、需求、信念与渴望',
        '在面对关系压力时，真实而清晰地表达自己',
      ] },
      { title: 'Relationship Values｜关系价值观探索小练习', points: [
        '探索自己在亲密关系中真正重视的价值',
        '当不同价值观或伴侣的需求发生冲突时',
        '探索关系形式与个人价值观之间的契合度',
      ] },
      { title: 'Opening Up with Intention｜如何有意识地探索开放关系', points: [
        '开放关系前的自我探索与准备',
        '边界、关系协议与性健康议题的协商',
        '探索适合双方的节奏与关系形式',
      ] },
      { title: 'Interaction & Q&A｜互动与问答', points: [
        '回应讲座前问卷中提前收集的精选问题',
        '现场提问与开放讨论',
      ] },
    ],
    resources: [{
      type: 'registration',
      provider: 'Google Forms',
      title: '报名并填写讲座前问卷',
      url: 'https://forms.gle/mtW6BNe2nT26dkxJA',
    }],
  },
]

export function eventPath(event: PublicEvent) {
  return '/events/' + event.slug
}

export function hasEnded(event: PublicEvent, now = Date.now()) {
  return Date.parse(event.endAt) <= now
}

export function registrationResource(event: PublicEvent, now = Date.now()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: event.timezone, year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(now)
  const localDate = ['year', 'month', 'day'].map(unit => parts.find(part => part.type === unit)?.value).join('-')
  if (hasEnded(event, now) || event.registrationStatus !== 'open' || localDate > event.registrationDeadline) return undefined
  return event.resources?.find(resource => resource.type === 'registration')
}

export function eventDate(event: PublicEvent) {
  return new Intl.DateTimeFormat('zh-CN', {
    timeZone: event.timezone, year: 'numeric', month: 'long', day: 'numeric', weekday: 'long',
  }).format(new Date(event.startAt))
}

export function eventTime(event: PublicEvent) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: event.timezone, hour: 'numeric', minute: '2-digit',
  })
  return formatter.formatRange(new Date(event.startAt), new Date(event.endAt)) + '（西雅图时间）'
}

export function deadlineDate(event: PublicEvent) {
  return new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric', weekday: 'long',
  }).format(new Date(event.registrationDeadline + 'T00:00:00Z'))
}
