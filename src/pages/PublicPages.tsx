import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Action, MissingPage, Notice, PageTitle, Placeholder } from '../components/ui'
import { EventCard } from '../components/EventCard'
import { brand, sampleResponses, topics } from '../data/demo'
import { useDemo } from '../data/DemoProvider'

export function HomePage() {
  const { events } = useDemo()
  const next = events.filter(event => event.status === '�����ٰ�')
    .sort((first, second) => first.date.localeCompare(second.date))[0]

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">{brand.englishName} �� {brand.city}</p>
          <h1>{brand.slogan[0]}<br />{brand.slogan[1]}</h1>
          <p className="hero-copy">�������塢���ݡ���������ϵ���Լ������Լ�������Ա��Ҳ����ֻ��������</p>
          <div className="actions"><Action to="/events">̽�����ڻ</Action><Action to="/about" secondary>��ʶ CSL</Action></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <span className="circle circle-earth" /><span className="circle circle-leaf" /><span className="circle circle-rose" />
          <span className="orbit orbit-forward" /><span className="orbit orbit-back" />
        </div>
      </section>
      <section className="home-section">
        <div className="section-heading"><h2>��һ�μ���</h2><Link to="/events">�鿴ȫ���</Link></div>
        {next ? <EventCard event={next} /> : <p>���޼����ٰ�Ļ��</p>}
      </section>
      <section className="home-section"><h2>������Щʲô��</h2>
        <ul className="topic-grid">{topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
      </section>
      <section className="card invitation"><h2>��ʲô����һֱ���ĵģ�</h2><Action to="/submit">������������뷨</Action></section>
    </>
  )
}

export function EventsPage() {
  const { events } = useDemo()
  return <>
    <PageTitle title="�����"><p>��������������Щ���Ҳ��������������������⡣</p></PageTitle>
    <div className="card-grid">{events.map(event => <EventCard key={event.id} event={event} />)}</div>
  </>
}

export function EventDetailPage() {
  const { eventId } = useParams()
  const { events } = useDemo()
  const event = events.find(item => item.id === eventId)
  if (!event) return <MissingPage />

  return <>
    <Link to="/events">���ػ�б�</Link>
    <PageTitle title={event.title}>
      <p className="meta"><time dateTime={event.date}>{event.date}</time><span>{brand.city}</span><span>{event.status}</span></p>
      <p>{event.description}</p>
    </PageTitle>
    <section className="card prose-card">
      <h2>�����</h2>
      <p>���� �� {event.category}</p>
      <p>������ʽ �� {event.mode}</p>
      <p>����ʱ�䡢�ص㼰���δ���֯��ȷ�ϡ�</p>
      <p>���������ѡ�������������μ�ǰ���Ķ�<Link to="/guidelines">������Ϊ׼��</Link>�ݰ���</p>
      {event.status === '�����ٰ�' && event.mode !== '���豨��'
        ? <Action to={'/events/' + event.id + '/register'}>ģ�ⱨ��</Action>
        : <Notice>{event.status === '�ѽ���' ? '��ѽ�����' : '�ⳡ����豨����'}</Notice>}
    </section>
  </>
}

function DemoForm({ title, eventTitle, options, back }: { title: string; eventTitle?: string; options: string[]; back: string }) {
  const [submitted, setSubmitted] = useState(false)

  return <>
    <PageTitle title={title}>{eventTitle && <p>{eventTitle}</p>}</PageTitle>
    <Notice>��ʾ����ֻ����Ԥ��ʾ�����������ᷢ�ͻ򱣴����ݡ�</Notice>
    {submitted ? (
      <section className="card prose-card">
        <div role="status"><h2>ģ���ύ�ɹ�</h2><p>���β��������������ύ���̡�</p></div>
        <Action to={back}>����{eventTitle ? '�����' : '��ҳ'}</Action>
      </section>
    ) : (
      <form className="card prose-card form-stack" onSubmit={event => { event.preventDefault(); setSubmitted(true) }}>
        {eventTitle && <p>ʾ����ϵ��ʽ �� demo@example.com</p>}
        <label>{eventTitle ? 'ϣ�����۵�����' : '�������ʲô��'}
          <select required defaultValue="">
            <option value="" disabled>��ѡ��һ��ʾ��</option>
            {options.map(option => <option key={option}>{option}</option>)}
          </select>
        </label>
        <button className="button" type="submit">ģ���ύ</button>
      </form>
    )}
  </>
}

export function RegistrationPage() {
  const { eventId } = useParams()
  const { events } = useDemo()
  const event = events.find(item => item.id === eventId)
  if (!event) return <MissingPage />

  const back = '/events/' + event.id
  if (event.status === '�ѽ���' || event.mode === '���豨��') {
    return <><PageTitle title="�����" /><Notice>{event.status === '�ѽ���' ? '��ѽ�����' : '�ⳡ����豨����'}</Notice><Action to={back}>���ػ����</Action></>
  }

  return <DemoForm key={event.id} title="�����" eventTitle={event.title} options={sampleResponses.registration} back={back} />
}

export function SubmissionPage() {
  return <DemoForm title="����Ͷ��" options={sampleResponses.submission} back="/" />
}

export function ResourcesPage() {
  return <Placeholder title="��������Դ" detail="���ｫ��¼��عˡ�֪ʶ�������Ƽ���Դ��������ʽ�������ݡ�" />
}

export function AboutPage() {
  return <>
    <PageTitle title="���� CSL"><p>{brand.englishName} �� {brand.city}</p></PageTitle>
    <section className="card prose-card"><h2>{brand.name}</h2>
      <p>������һ��������ͼ����Ϊ��Ҫ������������������ͨ�����»��֪ʶ�����Ϳ������ۣ�̽�����塢�ԡ����ݡ����������ܹ�ϵ��</p>
      <div className="actions"><Action to="/join">��������</Action><Action to="/guidelines" secondary>������Ϊ׼��</Action></div>
    </section>
  </>
}

export function JoinPage() {
  return <><Placeholder title="��������" detail="־Ը����ļ����ϵ��������֯��ȷ�ϡ�����������ʾ������˽������ۻ�����⡣" /><Action to="/events">����</Action></>
}

export function GuidelinesPage() {
  return <>
    <PageTitle title="������Ϊ׼��" />
    <Notice>�ڲ����۲ݰ� �� ��ʽ׼�����֯��ȷ�ϡ�</Notice>
    <section className="card prose-card">
      <h2>��β�������</h2>
      <ul className="guidelines"><li>����ÿ���˵ı߽硣</li><li>���Ա��Ҳ����ֻ������</li><li>������ͬ�۵㣬���˴���������ռ䡣</li></ul>
    </section>
  </>
}
