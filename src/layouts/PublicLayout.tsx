import { Link, NavLink, Outlet } from 'react-router-dom'
import { brand } from '../data/demo'
import { publicNav } from '../data/navigation'

export function PublicLayout() {
  return (
    <div className="site-shell">
      <a className="skip" href="#main">��������</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <Link className="brand" to="/"><strong>{brand.mark}</strong><span>{brand.name}</span></Link>
          <nav className="public-nav" aria-label="���ڵ���">
            {publicNav.map(item => <NavLink key={item.path} to={item.path} end={item.path === '/'}>{item.label}</NavLink>)}
            <Link className="console-link" to="/organizer">��֯�� Demo</Link>
          </nav>
        </div>
      </header>
      <main className="wrap public-main" id="main"><Outlet /></main>
      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div><strong>{brand.englishName} �� {brand.city}</strong><p>�ڲ�����ԭ�� �� ����ʾ��������������ʾ��</p></div>
          <nav className="actions" aria-label="��������"><Link to="/join">��������</Link><Link to="/guidelines">������Ϊ׼��</Link></nav>
        </div>
      </footer>
    </div>
  )
}
