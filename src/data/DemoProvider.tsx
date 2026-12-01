import { createContext, useContext, useState, type ReactNode } from 'react'
import type { ApplicationStatus, CommunityEvent } from '../types'
import { events, sampleApplication } from './demo'

type EditableFields = Pick<CommunityEvent, 'title' | 'date' | 'mode'>

interface DemoState {
  events: CommunityEvent[]
  updateEvent: (id: string, fields: EditableFields) => void
  applicationStatus: ApplicationStatus
  setApplicationStatus: (status: ApplicationStatus) => void
}

const DemoContext = createContext<DemoState | null>(null)

export function DemoProvider({ children }: { children: ReactNode }) {
  const [eventList, setEvents] = useState(events)
  const [applicationStatus, setApplicationStatus] = useState(sampleApplication.status)

  function updateEvent(id: string, fields: EditableFields) {
    setEvents(current => current.map(event => event.id === id ? { ...event, ...fields } : event))
  }

  return (
    <DemoContext.Provider value={{ events: eventList, updateEvent, applicationStatus, setApplicationStatus }}>
      {children}
    </DemoContext.Provider>
  )
}

export function useDemo() {
  const demo = useContext(DemoContext)
  if (!demo) throw new Error('DemoProvider is required')
  return demo
}
