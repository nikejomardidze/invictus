import { useEffect } from 'react'
import { Navigate, Routes, Route, useLocation } from 'react-router-dom'
import { useSession } from './hooks/useSession'
import Header from './ui/Header'
import CommunityDirectory from './features/communities/CommunityDirectory'
import LandingPage from './pages/LandingPage'
import AuthPage from './pages/AuthPage'
import HomePage from './pages/HomePage'
import ProfilePage from './pages/ProfilePage'
import CommunityPage from './pages/CommunityPage'
import GamesPage from './pages/GamesPage'

export default function App() {
  const { ready } = useSession()
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return (
    <div className="shell">
      <Header key={pathname} />
      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/explore" element={<CommunityDirectory />} />
          <Route
            path="/communities"
            element={<CommunityDirectory community />}
          />
          <Route path="/communities/:id" element={<CommunityPage />} />
          <Route path="/games" element={<GamesPage />} />
          <Route path="/home" element={ready && <HomePage />} />
          <Route path="/login" element={ready && <AuthPage mode="login" />} />
          <Route
            path="/register"
            element={ready && <AuthPage mode="register" />}
          />
          <Route path="/profile" element={ready && <ProfilePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}
