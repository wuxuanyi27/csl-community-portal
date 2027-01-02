import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Action, MissingPage, Notice, PageTitle } from '../components/ui'
import { dashboardSamples, organizers, registrationModes, sampleApplication } from '../data/demo'
import { useDemo } from '../data/DemoProvider'
import type { CommunityEvent } from '../types'

export function DashboardPage() {
  const { events } = useDemo()
  const stats = [
    { label: '活动', value: events.length, to: 'events' },
    { label: '待审核报名（示例）', value: dashboardSamples.pending, to: 'registrations' },
    { label: '匿名投稿（示例）', value: dashboardSamples.submissions, to: 'feedback' },
  ]

  return <>
    <PageTitle title="Dashboard" />
    <div className="stats">{stats.map(stat => <Link className="card stat" key={stat.to} to={stat.to}><span>{stat.label}</span><strong>{stat.value}</strong></Link>)}</div>
    <section className="card prose-card"><h2>即将举办</h2><ul className="guidelines">
      {events.filter(event => event.status === '即将举办').map(event => <li key={event.id}><Link to={'events/' + event.id + '/edit'}>{event.title}</Link></li>)}
    </ul></section>
  </>
}

export function ManageEventsPage() {
  const { events } = useDemo()
  return <>
    <PageTitle title="活动管理"><p>编辑示例活动的名称、日期与报名模式。更改仅在当前组织者 Demo 会话中生效，刷新后恢复示例数据。公开活动由独立的活动配置维护。</p></PageTitle>
    <div className="card table-card">
      <table>
        <thead><tr><th scope="col">活动</th><th scope="col">日期</th><th scope="col">状态</th><th scope="col">操作</th></tr></thead>
        <tbody>{events.map(event => <tr key={event.id}>
          <th scope="row">{event.title}</th><td>{event.date}</td><td>{event.status}</td>
          <td><Link to={event.id + '/edit'} aria-label={'编辑' + event.title}>编辑</Link></td>
        </tr>)}</tbody>
      </table>
    </div>
  </>
}

function EditEventForm({ event }: { event: CommunityEvent }) {
  const { updateEvent } = useDemo()
  const navigate = useNavigate()
  const [title, setTitle] = useState(event.title)
  const [date, setDate] = useState(event.date)
  const [mode, setMode] = useState(event.mode)

  function save(formEvent: FormEvent<HTMLFormElement>) {
    formEvent.preventDefault()
    if (!title.trim()) return
    updateEvent(event.id, { title: title.trim(), date, mode })
    navigate('/organizer/events')
  }

  return <>
    <PageTitle title="编辑活动" />
    <Notice>请仅使用虚构的活动内容。</Notice>
    <form className="card prose-card form-stack" onSubmit={save}>
      <label>名称<input value={title} required maxLength={80} onChange={input => setTitle(input.target.value)} /></label>
      <label>日期<input type="date" value={date} required onChange={input => setDate(input.target.value)} /></label>
      <label>报名模式<select value={mode} onChange={input => setMode(input.target.value as CommunityEvent['mode'])}>
        {registrationModes.map(option => <option key={option}>{option}</option>)}
      </select></label>
      <div className="actions"><button className="button" type="submit" disabled={!title.trim()}>保存演示修改</button><Action to="/organizer/events" secondary>取消</Action></div>
    </form>
  </>
}

export function EditEventPage() {
  const { eventId } = useParams()
  const { events } = useDemo()
  const event = events.find(item => item.id === eventId)
  return event ? <EditEventForm key={event.id} event={event} /> : <MissingPage consoleArea />
}

export function ManageRegistrationsPage() {
  const { applicationStatus, setApplicationStatus } = useDemo()
  return <>
    <PageTitle title="报名管理" />
    <section className="card prose-card">
      <h2>示例申请 #{sampleApplication.id}</h2>
      <p role="status">状态 · {applicationStatus}（模拟）</p>
      <div className="actions">
        <button className="button" type="button" onClick={() => setApplicationStatus('已通过')}>模拟通过</button>
        <button className="button secondary" type="button" onClick={() => setApplicationStatus('未通过')}>模拟拒绝</button>
      </div>
    </section>
  </>
}

export function PermissionsPage() {
  return <>
    <PageTitle title="组织者与权限管理" />
    <section className="card prose-card"><h2>初始组织者</h2>
      <ul className="guidelines">{organizers.map(name => <li key={name}>{name} · 超级管理员</li>)}</ul>
      <Notice>模块级权限配置 · 后续功能，暂未实现。</Notice>
    </section>
  </>
}
