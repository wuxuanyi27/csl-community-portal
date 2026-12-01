import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function Action({ to, secondary = false, children }: { to: string; secondary?: boolean; children: ReactNode }) {
  return <Link to={to} className={secondary ? 'button secondary' : 'button'}>{children}</Link>
}

export function PageTitle({ title, children }: { title: string; children?: ReactNode }) {
  return <header className="page-title"><h1>{title}</h1>{children}</header>
}

export function Notice({ children }: { children: ReactNode }) {
  return <p className="notice">{children}</p>
}

export function Placeholder({ title, detail }: { title: string; detail: string }) {
  return <><PageTitle title={title} /><section className="card"><h2>�������� �� ��δʵ��</h2><p>{detail}</p></section></>
}

export function MissingPage({ consoleArea = false }: { consoleArea?: boolean }) {
  return <><PageTitle title="�Ҳ������ҳ��" /><Action to={consoleArea ? '/organizer' : '/'}>����{consoleArea ? '����̨' : '��ҳ'}</Action></>
}
