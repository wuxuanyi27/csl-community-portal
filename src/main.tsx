import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { MissingPage, Placeholder } from './components/ui'
import { DemoProvider } from './data/DemoProvider'
import { modulePreviews } from './data/navigation'
import { OrganizerLayout } from './layouts/OrganizerLayout'
import { PublicLayout } from './layouts/PublicLayout'
import { DashboardPage, EditEventPage, ManageEventsPage, ManageRegistrationsPage, PermissionsPage } from './pages/OrganizerPages'
import { AboutPage, EventDetailPage, EventsPage, GuidelinesPage, HomePage, JoinPage, RegistrationPage, ResourcesPage, SubmissionPage } from './pages/PublicPages'
import './styles.css'

function Portal() {
  const { pathname, hash } = useLocation()
  useEffect(() => { if (hash) document.getElementById(hash.slice(1))?.scrollIntoView(); else window.scrollTo(0, 0) }, [pathname, hash])

  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="events" element={<EventsPage />} />
        <Route path="events/:eventId" element={<EventDetailPage />} />
        <Route path="resources" element={<ResourcesPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="join" element={<JoinPage />} />
        <Route path="guidelines" element={<GuidelinesPage />} />
        <Route path="*" element={<MissingPage />} />
      </Route>
      <Route path="organizer" element={<OrganizerLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="demo/events/:eventId/register" element={<RegistrationPage />} />
        <Route path="demo/submit" element={<SubmissionPage />} />
        <Route path="events" element={<ManageEventsPage />} />
        <Route path="events/:eventId/edit" element={<EditEventPage />} />
        <Route path="registrations" element={<ManageRegistrationsPage />} />
        <Route path="permissions" element={<PermissionsPage />} />
        {modulePreviews.map(({ path, label, detail }) => <Route key={path} path={path} element={<Placeholder title={label} detail={detail} />} />)}
        <Route path="*" element={<MissingPage consoleArea />} />
      </Route>
    </Routes>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode><BrowserRouter><DemoProvider><Portal /></DemoProvider></BrowserRouter></StrictMode>,
)
