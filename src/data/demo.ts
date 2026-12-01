import type { ApplicationStatus, CommunityEvent, RegistrationMode } from '../types'

export const brand = {
  name: '������Ȥ�о���',
  englishName: 'Chinese Sexuality Lab',
  mark: 'CSL.',
  city: 'Seattle',
  slogan: ['�� CSL��', '�����Ǵ�󷽷����ԡ�'],
}

export const events: CommunityEvent[] = [
  {
    id: 'talk-about-sex',
    title: '����Ϊʲô����̸�ԣ�',
    date: '2026-12-17',
    category: '��������',
    status: '�����ٰ�',
    description: '�����߳ܡ����������ܹ�ϵ��һ�ο������ۡ�',
    mode: '��˱���',
  },
  {
    id: 'identity-and-self',
    title: '�� LGBTQ ��ʶ�Լ�',
    date: '2026-11-14',
    category: '�������Ԫ',
    status: '�ѽ���',
    description: '�Ӷ�Ԫ���ݳ�����̽�����������⡣',
    mode: '�ȵ��ȵ�',
  },
]

export const registrationModes: RegistrationMode[] = ['�ȵ��ȵ�', '��˱���', '���豨��']
export const sampleApplication = {
  id: '001',
  status: '�����' as ApplicationStatus,
}
export const sampleResponses = {
  registration: ['�����������ô�������ܻ��⡣', '����������Ϊ����'],
  submission: ['��������ô�����Լ��ı߽硣', 'ϣ����һ�ڹ���������������ͬ�����ۡ�'],
}
export const dashboardSamples = { pending: 8, submissions: 3 }
export const organizers = ['Mira', 'wxy']
export const topics = ['����������', '���ܹ�ϵ', '�������Ԫ', '������̽��']
