import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

type ContactMessage = {
  id: string
  name: string
  email: string
  message: string
  created_at: string
}

type LoadStatus = 'loading' | 'ready' | 'error'

export function MessagesList() {
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [status, setStatus] = useState<LoadStatus>('loading')

  const loadMessages = useCallback(async () => {
    setStatus('loading')
    const { data, error } = await supabase
      .from('contact_messages')
      .select('id, name, email, message, created_at')
      .order('created_at', { ascending: false })

    if (error || !Array.isArray(data)) {
      setStatus('error')
      return
    }
    setMessages(data as ContactMessage[])
    setStatus('ready')
  }, [])

  useEffect(() => {
    loadMessages()
  }, [loadMessages])

  return (
    <section className="messages-section">
      <div className="messages-toolbar">
        <h1>Messages ({messages.length})</h1>
        <button className="btn btn-small btn-outline" type="button" onClick={loadMessages}>
          Actualiser
        </button>
      </div>

      {status === 'loading' && <p>Chargement des messages...</p>}

      {status === 'error' && (
        <p className="form-feedback form-error" role="alert">
          Les messages n'ont pas pu être chargés. Merci de réessayer.
        </p>
      )}

      {status === 'ready' && messages.length === 0 && <p>Aucun message pour le moment.</p>}

      {status === 'ready' && messages.length > 0 && (
        <ul className="message-list">
          {messages.map((item) => (
            <li key={item.id} className="message-card">
              <div className="message-meta">
                <strong>{item.name}</strong>
                <a href={`mailto:${item.email}`}>{item.email}</a>
                <time dateTime={item.created_at}>
                  {new Date(item.created_at).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' })}
                </time>
              </div>
              <p className="message-body">{item.message}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
