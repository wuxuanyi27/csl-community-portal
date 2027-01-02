import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Action, MissingPage, Notice, PageTitle, Placeholder } from '../components/ui'
import { EventCard } from '../components/EventCard'
import { brand, sampleResponses, topics } from '../data/demo'
import { useDemo } from '../data/DemoProvider'
import { deadlineDate, eventDate, eventTime, hasEnded, publicEvents, registrationResource, type EventResource } from '../data/events'

function useEventClock() {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const refresh = () => setNow(Date.now())
    const interval = window.setInterval(refresh, 1000)
    window.addEventListener('focus', refresh)
    return () => {
      window.clearInterval(interval)
      window.removeEventListener('focus', refresh)
    }
  }, [])
  return now
}

export function HomePage() {
  const now = useEventClock()
  const next = publicEvents.filter(event => !hasEnded(event, now))
    .sort((a, b) => Date.parse(a.startAt) - Date.parse(b.startAt))[0]

  return <>
    <section className="hero portal-hero">
      <div>
        <p className="eyebrow">{brand.englishName} · {brand.city}</p>
        <h1>{brand.slogan.join('')}</h1>
        <p className="hero-copy">关于身体、身份、欲望、关系，以及我们自己。你可以表达，也可以只是倾听。</p>
      </div>
    </section>
    <section className="home-section">
      <div className="section-heading"><h2>下一次见面</h2><Link to="/events">查看全部活动</Link></div>
      {next ? <EventCard event={next} now={now} /> : <p>暂无即将举办的活动。</p>}
      <p className="mt-4"><Link to="/events#past-events">浏览往期活动</Link></p>
    </section>
    <section className="home-section"><h2>我们聊些什么？</h2>
      <ul className="topic-grid">{topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
    </section>
  </>
}

export function EventsPage() {
  const now = useEventClock()
  const sorted = [...publicEvents].sort((a, b) => Date.parse(a.startAt) - Date.parse(b.startAt))
  const upcoming = sorted.filter(event => !hasEnded(event, now))
  const past = sorted.filter(event => hasEnded(event, now)).reverse()
  return <>
    <PageTitle title="活动中心"><p>了解 CSL 的近期活动和往期档案。</p></PageTitle>
    <section className="event-list-section">
      <h2>即将举办</h2>
      {upcoming.length ? <div className="card-grid">{upcoming.map(event => <EventCard key={event.id} event={event} now={now} />)}</div> : <p>暂无即将举办的活动。</p>}
    </section>
    <section className="event-list-section" id="past-events">
      <h2>往期活动</h2>
      {past.length ? <div className="card-grid">{past.map(event => <EventCard key={event.id} event={event} now={now} />)}</div> : <p>暂无已发布的往期活动档案。</p>}
    </section>
  </>
}

function RegistrationLink({ resource }: { resource: EventResource }) {
  const [feedback, setFeedback] = useState('')
  const linkField = useRef<HTMLInputElement>(null)

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(resource.url)
      setFeedback('链接已复制。')
    } catch {
      setFeedback('自动复制失败。请长按或选中报名链接，手动复制。')
      linkField.current?.focus()
      linkField.current?.select()
    }
  }

  return <>
    <a className="button" href={resource.url}>{resource.title}</a>
    <details className="registration-fallback">
      <summary>无法打开表单？复制报名链接</summary>
      <div className="form-stack">
        <p className="mt-2">如果在微信等 App 内无法打开，请从右上角菜单选择「在浏览器打开」，或把报名链接粘贴到 Safari 或 Chrome 的地址栏。</p>
        <label htmlFor="registration-url">报名链接
          <input id="registration-url" ref={linkField} type="url" value={resource.url} readOnly onFocus={event => event.currentTarget.select()} />
        </label>
        <button className="button secondary mt-2" type="button" onClick={copyLink}>复制链接</button>
        <p role="status" className="mt-2">{feedback}</p>
      </div>
    </details>
  </>
}

export function EventDetailPage() {
  const now = useEventClock()
  const { eventId } = useParams()
  const event = publicEvents.find(item => item.slug === eventId)
  if (!event) return <MissingPage />

  const registration = registrationResource(event, now)
  const ended = hasEnded(event, now)

  return <>
    <Link to="/events">返回活动列表</Link>
    <PageTitle title={event.title}>
      <p lang="en">{event.titleEn}</p>
      <p className="meta"><span>第 {event.id} 期</span><span>{ended ? '往期活动' : '即将举办'}</span></p>
    </PageTitle>
    <section className="card prose-card event-details">
      <h2>活动与报名</h2>
      <dl className="event-facts event-registration-facts">
        <div><dt>时间</dt><dd><time dateTime={event.startAt}>{eventDate(event)} · {eventTime(event)}</time></dd></div>
        <div><dt>人数限制</dt><dd>{event.capacity} 人</dd></div>
        <div><dt>报名截止</dt><dd><time dateTime={event.registrationDeadline}>{deadlineDate(event)}</time>（西雅图时间）</dd></div>
      </dl>
      {registration ? <RegistrationLink resource={registration} /> : <Notice>{ended ? '活动已结束。' : '目前报名已关闭。'}</Notice>}
    </section>
    <section className="card prose-card">
      <h2>活动信息</h2>
      <p>{event.description}</p>
      <dl className="event-facts">
        <div><dt>地点</dt><dd>{event.location}{event.locationConfirmed ? '' : '（暂定）'}</dd></div>
        <div><dt>活动形式</dt><dd>{event.format}</dd></div>
      </dl>
      <p>{event.participation}</p>
    </section>
    <section className="card prose-card">
      <h2>嘉宾</h2>
      <ul>{event.speakers.map(speaker => <li key={speaker.name}>{speaker.name} · {speaker.role}</li>)}</ul>
    </section>
    <section className="card prose-card">
      <h2>活动内容</h2>
      <ol className="event-topics">
        {event.topics.map((topic, index) => <li key={topic.title}>
          <h3>{String(index + 1).padStart(2, '0')}. {topic.title}</h3>
          <ul className="guidelines">{topic.points.map(point => <li key={point}>{point}</li>)}</ul>
        </li>)}
      </ol>
    </section>
    <section className="card prose-card"><h2>活动定位</h2><p>{event.positioning}</p></section>
  </>
}
function DemoForm({ title, eventTitle, options, back }: { title: string; eventTitle?: string; options: string[]; back: string }) {
  const [submitted, setSubmitted] = useState(false)

  return <>
    <PageTitle title={title}>{eventTitle && <p>{eventTitle}</p>}</PageTitle>
    <Notice>演示表单只接受预设示例。操作不会发送或保存数据。</Notice>
    {submitted ? (
      <section className="card prose-card">
        <div role="status"><h2>模拟提交成功</h2><p>本次操作仅用于体验提交流程。</p></div>
        <Action to={back}>返回{eventTitle ? '活动管理' : '首页'}</Action>
      </section>
    ) : (
      <form className="card prose-card form-stack" onSubmit={event => { event.preventDefault(); setSubmitted(true) }}>
        {eventTitle && <p>示例联系方式 · demo@example.com</p>}
        <label>{eventTitle ? '希望讨论的问题' : '你想分享什么？'}
          <select required defaultValue="">
            <option value="" disabled>请选择一条示例</option>
            {options.map(option => <option key={option}>{option}</option>)}
          </select>
        </label>
        <button className="button" type="submit">模拟提交</button>
      </form>
    )}
  </>
}

export function RegistrationPage() {
  const { eventId } = useParams()
  const { events } = useDemo()
  const event = events.find(item => item.id === eventId)
  if (!event) return <MissingPage />

  const back = '/organizer/events'
  if (event.status === '已结束' || event.mode === '无需报名') {
    return <><PageTitle title="活动报名" /><Notice>{event.status === '已结束' ? '活动已结束。' : '这场活动无需报名。'}</Notice><Action to={back}>返回活动管理</Action></>
  }

  return <DemoForm key={event.id} title="活动报名" eventTitle={event.title} options={sampleResponses.registration} back={back} />
}

export function SubmissionPage() {
  return <DemoForm title="匿名投稿" options={sampleResponses.submission} back="/" />
}

export function ResourcesPage() {
  return <Placeholder title="内容与资源" detail="这里将收录活动回顾、知识分享与推荐资源。暂无正式发布内容。" />
}

export function AboutPage() {
  return <>
    <PageTitle title="关于 CSL"><p>{brand.englishName} · {brand.city}</p></PageTitle>
    <section className="card prose-card"><h2>{brand.name}</h2>
      <p>我们是一个以西雅图华人为主要服务对象的社区。我们通过线下活动、知识分享和开放讨论，探索身体、性、身份、欲望与亲密关系。</p>
      <div className="actions"><Action to="/join">加入我们</Action><Action to="/guidelines" secondary>社区行为准则</Action></div>
    </section>
  </>
}

export function JoinPage() {
  return <><Placeholder title="加入我们" detail="志愿者招募与联系渠道待组织者确认。你可以先浏览活动，了解社区聚会的主题。" /><Action to="/events">浏览活动</Action></>
}

export function GuidelinesPage() {
  return <>
    <PageTitle title="社区行为准则" />
    <Notice>内部讨论草案 · 正式准则待组织者确认。</Notice>
    <section className="card prose-card">
      <h2>如何参与讨论</h2>
      <ul className="guidelines"><li>尊重每个人的边界。</li><li>可以表达，也可以只倾听。</li><li>允许不同观点，给彼此留出表达空间。</li></ul>
    </section>
  </>
}
