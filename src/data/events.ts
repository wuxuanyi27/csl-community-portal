import type { CommunityEvent } from '../types'

interface Resource {
  type: 'registration' | 'details' | 'recap' | 'materials' | 'feedback' | 'poll' | 'discussion'
  provider: string
  title: string
  url: string
}

export interface PublicEvent extends Pick<CommunityEvent, 'id' | 'title' | 'description'> {
  slug: string
  titleEn: string
  startAt: string
  endAt: string
  timezone: string
  location: string
  locationConfirmed: boolean
  capacity: number
  format: string
  registrationDeadline: string
  registrationStatus: 'open' | 'closed'
  participation: string
  speakers: string[]
  topics: { title: string; titleEn: string; points: string[] }[]
  resources: Resource[]
}

export const publicEvents: PublicEvent[] = [{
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
  format: '90 分钟主题讲座 + 30 分钟问答',
  registrationDeadline: '2027-01-06',
  registrationStatus: 'open',
  participation: '为保证充分的互动与交流空间，请提前报名并填写讲座前问卷。两项在同一份表单中完成。',
  description: '本次活动以心理教育与关系探索为主，适合对 Polyamory 感到好奇、正在探索非单偶关系、已有相关关系经验，或希望进一步理解亲密关系中自我与连接的参与者。我们不预设任何一种关系形式优于另一种关系形式。',
  speakers: ['Ivy Wang, LMFTA（伴侣咨询师）'],
  resources: [{
    type: 'registration',
    provider: 'Google Forms',
    title: '报名并填写讲座前问卷',
    url: 'https://forms.gle/mtW6BNe2nT26dkxJA',
  }],
  topics: [
    { title: '基础概念', titleEn: 'Introduction & Basic Concepts', points: [
      'Monogamy、Polyamory、Open Relationship 等不同关系形式简介',
      'Polyamory 中不同的关系结构与实践方式',
    ] },
    { title: '从预设到好奇', titleEn: 'From Assumptions to Curiosity', points: [
      '关于 Polyamory 的社会预设与刻板印象',
      '互动案例：Mono-Poly Relationship Dynamics',
      '性别、社会经济地位、文化背景与权力动态对关系的影响',
    ] },
    { title: '破除迷思与理解关系选择', titleEn: 'Beyond Myths: Why Polyamory?', points: [
      '关于 Polyamory 的常见误解',
      '人们选择多重亲密关系的不同动机',
    ] },
    { title: '多重亲密关系中的常见议题', titleEn: 'Common Relational Challenges', points: [
      'Jealousy：嫉妒及其背后的情绪与需求',
      '时间、精力与情感资源的分配',
      'Boundaries、Rules & Agreements：边界、规则与关系协议',
      '社会污名与关系身份的披露',
    ] },
    { title: '自我分化与关系能力', titleEn: 'Differentiation', points: [
      '什么是自我分化？为什么它在亲密关系中如此重要？',
      '觉察自己的感受、需求、信念与渴望',
      '在面对关系压力时，真实而清晰地表达自己',
    ] },
    { title: '关系价值观探索小练习', titleEn: 'Relationship Values', points: [
      '探索自己在亲密关系中真正重视的价值',
      '当不同价值观或伴侣的需求发生冲突时',
      '探索关系形式与个人价值观之间的契合度',
    ] },
    { title: '如何有意识地探索开放关系', titleEn: 'Opening Up with Intention', points: [
      '开放关系前的自我探索与准备',
      '边界、关系协议与性健康议题的协商',
      '探索适合双方的节奏与关系形式',
    ] },
    { title: '互动与问答', titleEn: 'Interaction & Q&A', points: [
      '回应讲座前问卷中提前收集的精选问题',
      '现场提问与开放讨论',
    ] },
  ],
}]

publicEvents.sort((a, b) => Date.parse(a.startAt) - Date.parse(b.startAt))
