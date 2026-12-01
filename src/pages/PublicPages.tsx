import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Action, MissingPage, Notice, PageTitle, Placeholder } from '../components/ui'
import { EventCard } from '../components/EventCard'
import { brand, sampleResponses, topics } from '../data/demo'
import { useDemo } from '../data/DemoProvider'

export function HomePage() {
  const { events } = useDemo()
  const next = events.filter(event => event.status === '即将举办')
    .sort((first, second) => first.date.localeCompare(second.date))[0]

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">{brand.englishName} · {brand.city}</p>
          <h1>{brand.slogan[0]}<br />{brand.slogan[1]}</h1>
          <p className="hero-copy">关于身体、身份、欲望、关系，以及我们自己。你可以表达，也可以只是倾听。</p>
          <div className="actions"><Action to="/events">探索近期活动</Action><Action to="/about" secondary>认识 CSL</Action></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <span className="circle circle-earth" /><span className="circle circle-leaf" /><span className="circle circle-rose" />
          <span className="orbit orbit-forward" /><span className="orbit orbit-back" />
        </div>
      </section>
      <section className="home-section">
        <div className="section-heading"><h2>下一次见面</h2><Link to="/events">查看全部活动</Link></div>
        {next ? <EventCard event={next} /> : <p>暂无即将举办的活动。</p>}
      </section>
      <section className="home-section"><h2>我们聊些什么？</h2>
        <ul className="topic-grid">{topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
      </section>
      <section className="card invitation"><h2>有什么是你一直想聊的？</h2><Action to="/submit">匿名分享你的想法</Action></section>
    </>
  )
}

export function EventsPage() {
  const { events } = useDemo()
  return <>
    <PageTitle title="活动中心"><p>看看接下来有哪些活动，也可以浏览过往的讨论主题。</p></PageTitle>
    <div className="card-grid">{events.map(event => <EventCard key={event.id} event={event} />)}</div>
  </>
}

export function EventDetailPage() {
  const { eventId } = useParams()
  const { events } = useDemo()
  const event = events.find(item => item.id === eventId)
  if (!event) return <MissingPage />

  return <>
    <Link to="/events">返回活动列表</Link>
    <PageTitle title={event.title}>
      <p className="meta"><time dateTime={event.date}>{event.date}</time><span>{brand.city}</span><span>{event.status}</span></p>
      <p>{event.description}</p>
    </PageTitle>
    <section className="card prose-card">
      <h2>活动安排</h2>
      <p>活动类别 · {event.category}</p>
      <p>报名方式 · {event.mode}</p>
      <p>具体时间、地点及场次待组织者确认。</p>
      <p>你可以自由选择表达或倾听。参加前可阅读<Link to="/guidelines">社区行为准则</Link>草案。</p>
      {event.status === '即将举办' && event.mode !== '无需报名'
        ? <Action to={'/events/' + event.id + '/register'}>模拟报名</Action>
        : <Notice>{event.status === '已结束' ? '活动已结束。' : '这场活动无需报名。'}</Notice>}
    </section>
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
        <Action to={back}>返回{eventTitle ? '活动详情' : '首页'}</Action>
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

  const back = '/events/' + event.id
  if (event.status === '已结束' || event.mode === '无需报名') {
    return <><PageTitle title="活动报名" /><Notice>{event.status === '已结束' ? '活动已结束。' : '这场活动无需报名。'}</Notice><Action to={back}>返回活动详情</Action></>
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
  return <><Placeholder title="加入我们" detail="志愿者招募与联系渠道待组织者确认。你可以先浏览示例活动，了解社区聚会的主题。" /><Action to="/events">浏览活动</Action></>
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
