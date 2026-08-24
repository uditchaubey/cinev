import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import { AppProvider } from './context/AppContext'
import AnimatedBackground from './components/AnimatedBackground'
import Navbar from './components/Navbar'
import MobileTabBar from './components/MobileTabBar'
import Footer from './components/Footer'

import Home from './pages/Home'
import Movies from './pages/Movies'
import TVShows from './pages/TVShows'
import Discover from './pages/Discover'
import SearchPage from './pages/Search'
import Details from './pages/Details'
import Random from './pages/Random'
import Watchlist from './pages/Watchlist'
import Person from './pages/Person'
import Trending from './pages/Trending'
import NotFound from './pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
  }, [pathname])
  return null
}

export default function App() {
  const location = useLocation()

  return (
    <AppProvider>
      <AnimatedBackground />
      <Navbar />
      <ScrollToTop />
      <main className="min-h-screen">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/tv" element={<TVShows />} />
            <Route path="/discover" element={<Discover />} />
            <Route path="/trending" element={<Trending />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/movie/:id" element={<Details mediaType="movie" />} />
            <Route path="/tv/:id" element={<Details mediaType="tv" />} />
            <Route path="/person/:id" element={<Person />} />
            <Route path="/random" element={<Random />} />
            <Route path="/watchlist" element={<Watchlist />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
      <MobileTabBar />
    </AppProvider>
  )
}
