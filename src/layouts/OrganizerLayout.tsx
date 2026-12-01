import { Link, NavLink, Outlet } from 'react-router-dom'
import { consoleNav } from '../data/navigation'
import { Notice } from '../components/ui'

export function OrganizerLayout() {
  return (
    <div className="console-shell">
      <a className="skip" href="#main">��������</a>
      <header className="console-header">
        <div className="wrap header-inner"><Link to="/organizer" className="brand"><strong>CSL.</strong><span>��֯�߹���̨</span></Link><Link to="/">���ع����Ż�</Link></div>
      </header>
      <div className="wrap console-grid">
        <aside><nav className="console-nav" aria-label="����̨ģ��">
          {consoleNav.map(item => <NavLink key={item.path} to={item.path} end={item.path === '.'}>{item.label}</NavLink>)}
        </nav></aside>
        <main id="main" className="console-main">
          <Notice>��֯�� Demo �� ����ʵ��¼��Ȩ�޿��ơ���ʾ�޸���ˢ�º����á�</Notice>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
