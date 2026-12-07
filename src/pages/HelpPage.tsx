import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Button } from '../components/Button'
import { PageHeader } from '../components/PageHeader'
import type { HelpMessage, Role } from '../types'

interface HelpPageProps {
  role: Role
  messages: HelpMessage[]
  onBack: () => void
  onOpenMenu: () => void
  onSubmit: (text: string) => void
}

const messageDate = new Intl.DateTimeFormat('sk-SK', { dateStyle: 'short', timeStyle: 'short' })
const maxMessageLength = 1000

export function HelpPage({ role, messages, onBack, onOpenMenu, onSubmit }: HelpPageProps) {
  const [draft, setDraft] = useState('')
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const logRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const log = logRef.current
    if (log) log.scrollTop = log.scrollHeight
  }, [messages.length])

  const submitMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    onSubmit(text)
    setDraft('')
    inputRef.current?.focus()
  }

  return (
    <main className="page">
      <PageHeader onOpenMenu={onOpenMenu} onBack={onBack}>
        <h1>{role === 'customer' ? 'Podpora zákazníka' : 'Podpora pracovníka'}</h1>
        <p className="subtitle">
          {role === 'customer'
            ? 'Máte otázku k prenájmu alebo k vozidlu?'
            : 'Potrebujete pomoc s prevzatím alebo správou vozidiel?'}
        </p>
      </PageHeader>

      <section className="overflow-hidden rounded-2xl border border-[#e4e7eb] shadow-[0_3px_10px_rgba(0,0,0,0.05)]" aria-labelledby="help-history-title">
        <div className="border-b border-[#e4e7eb] px-4 py-4 sm:px-5">
          <h2 id="help-history-title">História dotazov</h2>
        </div>
        <div
          ref={logRef}
          className="min-h-56 max-h-[45dvh] overflow-y-auto bg-[#f6f7f8] p-4 sm:p-5"
          role="log"
          aria-labelledby="help-history-title"
          tabIndex={messages.length > 0 ? 0 : undefined}
        >
          {messages.length === 0 ? (
            <div className="grid min-h-48 place-content-center gap-2 text-center">
              <h3>Zatiaľ tu nie sú žiadne dotazy</h3>
              <p className="text-sm text-[#666]">Napíšte prvú správu nižšie.</p>
            </div>
          ) : (
            <ol className="grid list-none gap-4">
              {messages.map((message) => (
                <li key={message.id} className="ml-auto grid w-fit max-w-[90%] gap-1.5">
                  <p className="whitespace-pre-wrap rounded-2xl rounded-br-sm bg-[#2c2c2c] px-4 py-3 leading-snug wrap-anywhere text-white">{message.text}</p>
                  <time className="justify-self-end text-xs text-[#666]" dateTime={message.sentAt}>
                    {messageDate.format(new Date(message.sentAt))}
                  </time>
                </li>
              ))}
            </ol>
          )}
        </div>

        <form className="grid gap-3 border-t border-[#e4e7eb] p-4 sm:p-5" onSubmit={submitMessage}>
          <label className="sr-only" htmlFor="help-message">Váš dotaz</label>
          <textarea
            ref={inputRef}
            id="help-message"
            rows={3}
            maxLength={maxMessageLength}
            placeholder="Napíšte nám, ako vám môžeme pomôcť"
            aria-describedby="help-prototype-note"
            value={draft}
            onChange={(event) => setDraft(event.currentTarget.value)}
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p id="help-prototype-note" className="max-w-80 text-xs leading-relaxed text-[#666]">
              Ukážkový chat. Dotazy sa neodosielajú podpore a po obnovení stránky sa vymažú.
            </p>
            <div className="ml-auto">
              <Button variant="primary" type="submit" disabled={!draft.trim()}>Pridať dotaz</Button>
            </div>
          </div>
        </form>
      </section>
    </main>
  )
}
