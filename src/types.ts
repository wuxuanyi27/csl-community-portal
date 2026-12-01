export type RegistrationMode = '先到先得' | '审核报名' | '无需报名'

export interface CommunityEvent {
  id: string
  title: string
  date: string
  category: string
  status: '即将举办' | '已结束'
  description: string
  mode: RegistrationMode
}

export type ApplicationStatus = '待审核' | '已通过' | '未通过'
