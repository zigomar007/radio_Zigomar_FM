import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import { AdminLogin } from './AdminLogin'
import { MessagesList } from './MessagesList'

export function AdminPage() {
  const [session, setSession] = useState<Session | null>(null)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setIsReady(true)
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
    })
    return () => listener.subscription.unsubscribe()
  }, [])

  async function handleSignOut() {
    await supabase.auth.signOut()
  }

  if (!isReady) {
    return <p className="admin-loading">Chargement...</p>
  }

  if (!session) {
    return <AdminLogin />
  }

  return (
    <div className="admin-page">
      <header className="admin-header">
        <div className="container admin-header-inner">
          <p className="brand">Messages reçus</p>
          <button className="btn btn-small btn-outline" type="button" onClick={handleSignOut}>
            Se déconnecter
          </button>
        </div>
      </header>
      <main className="container admin-main">
        <MessagesList />
      </main>
    </div>
  )
}
