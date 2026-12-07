import { useState, type FormEvent } from 'react'
import { supabase } from '../lib/supabase'

type Status = 'idle' | 'sending' | 'success' | 'error'

export function Contact() {
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()

    setStatus('sending')
    const { error } = await supabase.from('contact_messages').insert({ name, email, message })

    if (error) {
      setStatus('error')
      return
    }
    form.reset()
    setStatus('success')
  }

  return (
    <section id="contact" className="section section-alt">
      <div className="container contact-layout">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Écrivez-nous</h2>
          <p>
            Une question, une idée de chronique ou l'envie de partager une histoire ? Laissez-nous un message,
            nous vous répondrons dès que possible.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Votre nom
            <input name="name" type="text" required maxLength={100} autoComplete="name" />
          </label>
          <label>
            Votre e-mail
            <input name="email" type="email" required maxLength={254} autoComplete="email" />
          </label>
          <label>
            Votre message
            <textarea name="message" required maxLength={2000} rows={5} />
          </label>
          <button className="btn" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Envoi en cours...' : 'Envoyer le message'}
          </button>

          {status === 'success' && (
            <p className="form-feedback form-success" role="status">
              Merci ! Votre message a bien été envoyé.
            </p>
          )}
          {status === 'error' && (
            <p className="form-feedback form-error" role="alert">
              Le message n'a pas pu être envoyé. Merci de réessayer dans quelques instants.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
