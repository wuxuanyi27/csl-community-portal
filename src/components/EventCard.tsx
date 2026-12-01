import type { CommunityEvent } from '../types'
import { Action } from './ui'

export function EventCard({ event }: { event: CommunityEvent }) {
  return (
    <article className="card event-card">
      <p className="meta"><time dateTime={event.date}>{event.date}</time><span>{event.status}</span></p>
      <h3>{event.title}</h3>
      <p>{event.description}</p>
      <Action to={'/events/' + event.id} secondary>�˽�</Action>
    </article>
  )
}
