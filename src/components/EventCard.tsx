import { deadlineDate, eventDate, eventPath, eventTime, hasEnded, registrationResource, type PublicEvent } from '../data/events'
import { Action } from './ui'

export function EventCard({ event, now }: { event: PublicEvent; now: number }) {
  const registration = registrationResource(event, now)

  return (
    <article className="card event-card">
      <p className="meta"><span>第 {event.id} 期</span><span>{hasEnded(event, now) ? '已结束' : '即将举办'}</span></p>
      <h3>{event.title}</h3>
      <p lang="en">{event.titleEn}</p>
      <p className="event-card-info">
        <time dateTime={event.startAt}>{eventDate(event)} · {eventTime(event)}</time>
        <span>{event.location}{event.locationConfirmed ? '' : '（暂定）'}</span>
        <span>限 {event.capacity} 人</span>
        <span>报名截止 <time dateTime={event.registrationDeadline}>{deadlineDate(event)}</time></span>
      </p>
      <div className="actions">
        <Action to={eventPath(event)} secondary>活动详情</Action>
        {registration ? <a className="button" href={registration.url}>{registration.title}</a> : !hasEnded(event, now) && <span>报名已关闭</span>}
      </div>
    </article>
  )
}
