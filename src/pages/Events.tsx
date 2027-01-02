import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Action, MissingPage, PageTitle } from '../components/ui'
import { brand } from '../data/demo'
import { publicEvents, type PublicEvent } from '../data/events'

function useEvents() {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const refresh = () => setNow(Date.now())
    const timer = window.setInterval(refresh, 30000)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])
  return {
    upcoming: publicEvents.filter(event => Date.parse(event.endAt) > now),
    past: publicEvents.filter(event => Date.parse(event.endAt) <= now).reverse(),
  }
}

function Registration({ event, detail }: { event: PublicEvent; detail: boolean }) {
  const [message, setMessage] = useState('')
  const form = event.resources.find(resource => resource.type === 'registration')
  if (event.registrationStatus === 'closed') return <p>报名已关闭</p>
  if (!form) return null

  async function copy(url: string) {
    try {
      await navigator.clipboard.writeText(url)
      setMessage('链接已复制')
    } catch {
      setMessage('请长按或选中下方链接复制')
    }
  }

  return <div className="space-y-2">
    <a className="button" href={form.url} referrerPolicy="no-referrer">{detail ? form.title : '前往报名'} ↗</a>
    {detail && <div className="text-sm text-muted">
      <p>打不开 {form.provider}？ <button className="cursor-pointer underline" onClick={() => copy(form.url)}>复制报名链接</button></p>
      <p role="status">{message}</p>
      <p className="select-all wrap-anywhere">{form.url}</p>
    </div>}
  </div>
}

function EventPanel({ event, past = false, detail = false }: {
  event: PublicEvent; past?: boolean; detail?: boolean
}) {
  const date = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' } as const
  const schedule = new Intl.DateTimeFormat('zh-CN', {
    ...date, timeZone: event.timezone, hour: '2-digit', minute: '2-digit', hour12: false,
  }).formatRange(new Date(event.startAt), new Date(event.endAt))
  // The deadline is a calendar date, never a cutoff instant.
  const deadline = new Intl.DateTimeFormat('zh-CN', { ...date, timeZone: 'UTC' })
    .format(new Date(event.registrationDeadline))
  const Heading = detail ? 'h1' : 'h2'
  return <article className="card grid gap-3 max-md:p-4 bg-linear-to-br from-[#f1eaf6] via-[#faedef] to-surface md:grid-cols-[1.2fr_1fr] md:gap-9">
    <div>
      <p className="eyebrow">CSL · 第 {event.id} 期{past && ' · 已结束'}</p>
      <Heading className="mt-3 font-display text-2xl md:text-4xl">{event.title}</Heading>
      <p className="mt-1 text-muted" lang="en">{event.titleEn}</p>
      <p className="mt-2 font-semibold">{event.speakers.join('、')}</p>
      <p>{event.format}</p>
    </div>
    <div className="space-y-2 md:border-l md:border-line md:pl-8">
      <p className="font-semibold">{schedule}</p>
      <p className="text-sm text-muted">{event.timezone === 'America/Los_Angeles' ? '美国太平洋时间' : event.timezone}</p>
      <p>{event.location}{!event.locationConfirmed && '（暂定）'} · 限 {event.capacity} 人</p>
      {!past && <p>报名截止 · {deadline}</p>}
      {detail && !past && <p>{event.participation}</p>}
      <div className="actions pt-2">
        {!detail && <Action secondary to={'/events/' + event.slug}>活动详情</Action>}
        {!past && <Registration event={event} detail={detail} />}
      </div>
    </div>
  </article>
}

export function HomePage() {
  const { upcoming } = useEvents()
  return <>
    <h1 className="font-display text-[clamp(1.3rem,5.7vw,3.5rem)]">{brand.slogan.join('')}</h1>
    <p className="mt-3 max-w-2xl text-muted">我们在西雅图举办中文讲座与开放讨论，一起探索身体、性、身份、欲望与亲密关系。</p>
    <div className="my-3 flex items-center justify-between">
      <h2>下一期活动</h2><Link to="/events">全部活动</Link>
    </div>
    {upcoming.length ? <EventPanel event={upcoming[0]} /> : <p>下一期活动筹备中。</p>}
    <Link className="mt-5 inline-block" to="/events#past">浏览往期活动 →</Link>
  </>
}

export function EventsPage() {
  const { upcoming, past } = useEvents()
  return <>
    <PageTitle title="社区活动" />
    <section className="space-y-4">
      <h2>即将举办</h2>
      {upcoming.map(event => <EventPanel key={event.id} event={event} />)}
      {!upcoming.length && <p>暂无即将举办的活动。</p>}
    </section>
    <section id="past" className="mt-10 space-y-4">
      <h2>往期活动</h2>
      {past.map(event => <EventPanel key={event.id} event={event} past />)}
      {!past.length && <p>暂无已发布的活动档案。</p>}
    </section>
  </>
}

export function EventDetailPage() {
  const { eventId } = useParams()
  const { past } = useEvents()
  const event = publicEvents.find(item => item.slug === eventId)
  if (!event) return <MissingPage />
  return <div className="space-y-6">
    <Link to="/events">← 全部活动</Link>
    <EventPanel event={event} detail past={past.includes(event)} />
    <section className="max-w-3xl space-y-3">
      <h2>适合谁参加</h2>
      <p>{event.description}</p>
    </section>
    <h2>讲座内容</h2>
    <ol className="grid gap-4 md:grid-cols-2">
      {event.topics.map(({ title, titleEn, points }, index) => (
        <li className="card" key={title}>
          <h3><span className="mr-3 text-clay">{String(index + 1).padStart(2, '0')}</span>{title}</h3>
          <p className="mt-1 text-muted" lang="en">{titleEn}</p>
          <ul className="mt-3 list-disc space-y-1 pl-5 marker:text-clay">
            {points.map(point => <li key={point}>{point}</li>)}
          </ul>
        </li>
      ))}
    </ol>
    {!past.includes(event) && <Registration event={event} detail={false} />}
  </div>
}
