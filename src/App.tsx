import type { FC } from 'react'
import { Routes, Route } from 'react-router-dom'
import { ScheduleCallProvider } from './context/ScheduleCallContext'
import CustomCursor from './components/common/CustomCursor'
import { HomePage } from './pages/HomePage'
import { ServicesPage } from './pages/ServicesPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { ContactPage } from './pages/ContactPage'
import { AboutPage } from './pages/AboutPage'
import { PricingPage } from './pages/PricingPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'

const App: FC = () => {
  return (
    <>
      <ScheduleCallProvider>
        <CustomCursor />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/servicios" element={<ServicesPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/pricing" element={<PricingPage />} />
        </Routes>
      </ScheduleCallProvider>
    </>
  )
}

export default App
