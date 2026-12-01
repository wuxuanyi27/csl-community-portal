import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Action, MissingPage, Notice, PageTitle } from '../components/ui'
import { dashboardSamples, organizers, registrationModes, sampleApplication } from '../data/demo'
import { useDemo } from '../data/DemoProvider'
import type { CommunityEvent } from '../types'

export function DashboardPage() {
  const { events } = useDemo()
  const stats = [
    { label: '�', value: events.length, to: 'events' },
    { label: '����˱�����ʾ����', value: dashboardSamples.pending, to: 'registrations' },
    { label: '����Ͷ�壨ʾ����', value: dashboardSamples.submissions, to: 'feedback' },
  ]

  return <>
    <PageTitle title="Dashboard" />
    <div className="stats">{stats.map(stat => <Link className="card stat" key={stat.to} to={stat.to}><span>{stat.label}</span><strong>{stat.value}</strong></Link>)}</div>
    <section className="card prose-card"><h2>�����ٰ�</h2><ul className="guidelines">
      {events.filter(event => event.status === '�����ٰ�').map(event => <li key={event.id}><Link to={'events/' + event.id + '/edit'}>{event.title}</Link></li>)}
    </ul></section>
  </>
}

export function ManageEventsPage() {
  const { events } = useDemo()
  return <>
    <PageTitle title="�����"><p>�༭ʾ��������ơ������뱨��ģʽ�����Ļ�ͬ����ʾ�ڹ��ڶˡ�</p></PageTitle>
    <div className="card table-card">
      <table>
        <thead><tr><th scope="col">�</th><th scope="col">����</th><th scope="col">״̬</th><th scope="col">����</th></tr></thead>
        <tbody>{events.map(event => <tr key={event.id}>
          <th scope="row">{event.title}</th><td>{event.date}</td><td>{event.status}</td>
          <td><Link to={event.id + '/edit'} aria-label={'�༭' + event.title}>�༭</Link></td>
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
    <PageTitle title="�༭�" />
    <Notice>���ʹ���鹹�Ļ���ݡ�</Notice>
    <form className="card prose-card form-stack" onSubmit={save}>
      <label>����<input value={title} required maxLength={80} onChange={input => setTitle(input.target.value)} /></label>
      <label>����<input type="date" value={date} required onChange={input => setDate(input.target.value)} /></label>
      <label>����ģʽ<select value={mode} onChange={input => setMode(input.target.value as CommunityEvent['mode'])}>
        {registrationModes.map(option => <option key={option}>{option}</option>)}
      </select></label>
      <div className="actions"><button className="button" type="submit" disabled={!title.trim()}>������ʾ�޸�</button><Action to="/organizer/events" secondary>ȡ��</Action></div>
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
    <PageTitle title="��������" />
    <section className="card prose-card">
      <h2>ʾ������ #{sampleApplication.id}</h2>
      <p role="status">״̬ �� {applicationStatus}��ģ�⣩</p>
      <div className="actions">
        <button className="button" type="button" onClick={() => setApplicationStatus('��ͨ��')}>ģ��ͨ��</button>
        <button className="button secondary" type="button" onClick={() => setApplicationStatus('δͨ��')}>ģ��ܾ�</button>
      </div>
    </section>
  </>
}

export function PermissionsPage() {
  return <>
    <PageTitle title="��֯����Ȩ�޹���" />
    <section className="card prose-card"><h2>��ʼ��֯��</h2>
      <ul className="guidelines">{organizers.map(name => <li key={name}>{name} �� ��������Ա</li>)}</ul>
      <Notice>ģ�鼶Ȩ������ �� �������ܣ���δʵ�֡�</Notice>
    </section>
  </>
}
