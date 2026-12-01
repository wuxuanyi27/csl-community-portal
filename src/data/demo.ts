import type { ApplicationStatus, CommunityEvent, RegistrationMode } from '../types'

export const brand = {
  name: '华人性趣研究所',
  englishName: 'Chinese Sexuality Lab',
  mark: 'CSL.',
  city: 'Seattle',
  slogan: ['在 CSL，', '让我们大大方方聊性。'],
}

export const events: CommunityEvent[] = [
  {
    id: 'talk-about-sex',
    title: '我们为什么羞于谈性？',
    date: '2026-12-17',
    category: '开放讨论',
    status: '即将举办',
    description: '关于羞耻、表达与亲密关系的一次开放讨论。',
    mode: '审核报名',
  },
  {
    id: 'identity-and-self',
    title: '从 LGBTQ 认识自己',
    date: '2026-11-14',
    category: '身份与多元',
    status: '已结束',
    description: '从多元身份出发，探索自我与理解。',
    mode: '先到先得',
  },
]

export const registrationModes: RegistrationMode[] = ['先到先得', '审核报名', '无需报名']
export const sampleApplication = {
  id: '001',
  status: '待审核' as ApplicationStatus,
}
export const sampleResponses = {
  registration: ['想听听大家怎么开启亲密话题。', '我想以倾听为主。'],
  submission: ['想聊聊怎么表达自己的边界。', '希望有一期关于身份与自我认同的讨论。'],
}
export const dashboardSamples = { pending: 8, submissions: 3 }
export const organizers = ['Mira', 'wxy']
export const topics = ['身体与自我', '亲密关系', '身份与多元', '欲望与探索']
