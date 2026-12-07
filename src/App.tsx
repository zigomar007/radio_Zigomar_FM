import { useEffect, useState } from 'react'
import { About } from './components/About'
import { AdminPage } from './components/AdminPage'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Schedule } from './components/Schedule'

const ADMIN_HASH = '#admin'

export default function App() {
  const [hash, setHash] = useState(window.location.hash)

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  if (hash === ADMIN_HASH) {
    return <AdminPage />
  }

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Schedule />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
