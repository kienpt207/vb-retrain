import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from './store/AppContext'
import { AppShell } from './components/AppShell'
import { OverviewPage } from './pages/OverviewPage'
import { LibraryPage } from './pages/LibraryPage'
import { KnowledgeDetailPage } from './pages/KnowledgeDetailPage'
import { FeedPage } from './pages/FeedPage'
import { FeedArticlePage } from './pages/FeedArticlePage'
import { DigestsPage } from './pages/DigestsPage'
import { AskPage } from './pages/AskPage'

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <AppProvider>
        <AppShell>
          <Routes>
            <Route path="/" element={<Navigate to="/overview" replace />} />
            <Route path="/overview" element={<OverviewPage />} />
            <Route path="/library" element={<LibraryPage />} />
            <Route path="/library/:slug" element={<KnowledgeDetailPage />} />
            <Route path="/feed" element={<FeedPage />} />
            <Route path="/feed/:id" element={<FeedArticlePage />} />
            <Route path="/digests" element={<DigestsPage />} />
            <Route path="/ask" element={<AskPage />} />
          </Routes>
        </AppShell>
      </AppProvider>
    </BrowserRouter>
  )
}

export default App
