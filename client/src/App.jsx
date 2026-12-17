import { Route, Routes } from 'react-router-dom'
import BinderLayout from './components/BinderLayout.jsx'
import ContentsPage from './pages/ContentsPage.jsx'
import CoverPage from './pages/CoverPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import RecipePage from './pages/RecipePage.jsx'
import SectionPage from './pages/SectionPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<CoverPage />} />
      <Route element={<BinderLayout />}>
        <Route path="/contents" element={<ContentsPage />} />
        <Route path="/s/:sectionId" element={<SectionPage />} />
        <Route path="/s/:sectionId/:slug" element={<RecipePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
