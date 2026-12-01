import { Link, NavLink, Outlet } from 'react-router-dom'
import { brand } from '../data/demo'
import { publicNav } from '../data/navigation'

export function PublicLayout() {
  return (
    <div className="site-shell">
      <a className="skip" href="#main">跳到正文</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <Link className="brand" to="/"><strong>{brand.mark}</strong><span>{brand.name}</span></Link>
          <nav className="public-nav" aria-label="公众导航">
            {publicNav.map(item => <NavLink key={item.path} to={item.path} end={item.path === '/'}>{item.label}</NavLink>)}
            <Link className="console-link" to="/organizer">组织者 Demo</Link>
          </nav>
        </div>
      </header>
      <main className="wrap public-main" id="main"><Outlet /></main>
      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div><strong>{brand.englishName} · {brand.city}</strong><p>内部讨论原型 · 所有示例操作仅用于演示。</p></div>
          <nav className="actions" aria-label="社区链接"><Link to="/join">加入我们</Link><Link to="/guidelines">社区行为准则</Link></nav>
        </div>
      </footer>
    </div>
  )
}
