export type RegistrationMode = '�ȵ��ȵ�' | '��˱���' | '���豨��'

export interface CommunityEvent {
  id: string
  title: string
  date: string
  category: string
  status: '�����ٰ�' | '�ѽ���'
  description: string
  mode: RegistrationMode
}

export type ApplicationStatus = '�����' | '��ͨ��' | 'δͨ��'
