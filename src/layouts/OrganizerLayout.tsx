import { Link, NavLink, Outlet } from 'react-router-dom'
import { consoleNav } from '../data/navigation'
import { Notice } from '../components/ui'

export function OrganizerLayout() {
  return (
    <div className="console-shell">
      <a className="skip" href="#main">跳到正文</a>
      <header className="console-header">
        <div className="wrap header-inner"><Link to="/organizer" className="brand"><strong>CSL.</strong><span>组织者工作台</span></Link><Link to="/">返回公众门户</Link></div>
      </header>
      <div className="wrap console-grid">
        <aside><nav className="console-nav" aria-label="工作台模块">
          {consoleNav.map(item => <NavLink key={item.path} to={item.path} end={item.path === '.'}>{item.label}</NavLink>)}
        </nav></aside>
        <main id="main" className="console-main">
          <Notice>组织者 Demo · 无真实登录或权限控制。演示修改在刷新后重置。</Notice>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
