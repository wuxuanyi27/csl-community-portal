export const publicNav = [
  { path: '/', label: '��ҳ' },
  { path: '/events', label: '�' },
  { path: '/resources', label: '��������Դ' },
  { path: '/submit', label: '����Ͷ��' },
  { path: '/about', label: '���� CSL' },
]

export const modulePreviews = [
  { path: 'forms', label: '��������', detail: 'Ԥ������������������Ͷ����־Ը����ļ���õı���������ڡ�' },
  { path: 'content', label: '���ݹ���', detail: 'Ԥ�����¡���ع�����Դ�ı༭�ͷ�����ڡ�' },
  { path: 'feedback', label: 'Ͷ���뷴������', detail: 'Ԥ������Ͷ���뷴���Ĳ�����ڡ�' },
  { path: 'volunteers', label: '־Ը����ļ����', detail: 'Ԥ��־Ը����ļ�����������ڡ�' },
  { path: 'safety', label: '��ȫ��ٱ�����', detail: 'Ԥ���ٱ�������������Ϣ��Ȩ��ڡ�' },
  { path: 'settings', label: '��վ����', detail: 'Ԥ��Ʒ�ơ��İ�����վ������ڡ�' },
]

export const consoleNav = [
  { path: '.', label: 'Dashboard' },
  { path: 'events', label: '�����' },
  { path: 'registrations', label: '��������' },
  ...modulePreviews.slice(0, -1),
  { path: 'permissions', label: '��֯����Ȩ�޹���' },
  ...modulePreviews.slice(-1),
]
