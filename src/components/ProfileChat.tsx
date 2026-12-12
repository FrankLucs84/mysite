'use client'

import { useEffect, useRef, useState } from 'react'
import { MessageCircle, Send, X } from 'lucide-react'
import { answer } from './profileAnswers'

export default function ProfileChat() {
  const panel = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const log = useRef<HTMLDivElement>(null)
  const [questions, setQuestions] = useState<string[]>([])

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [questions])

  function ask(value: string) {
    const question = value.trim()
    if (!question) return
    setQuestions(history => [...history.slice(-19), question])
    input.current?.focus()
  }

  return (
    <>
      <button type="button" aria-haspopup="dialog" aria-label="Fai una domanda su Francesco"
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-primary-900 p-4 text-accent shadow-xl sm:px-5"
        onClick={() => { panel.current?.showModal(); input.current?.focus() }}>
        <MessageCircle size={22} /><span className="hidden text-sm font-bold sm:inline">Chiedi di Francesco</span>
      </button>
      <dialog ref={panel} aria-labelledby="chat-title"
        className="fixed inset-auto bottom-3 right-3 m-0 w-96 max-w-[calc(100vw-1.5rem)] overflow-hidden rounded-3xl text-sm text-primary-900 shadow-2xl backdrop:bg-black/25 sm:bottom-5 sm:right-5">
        <div className="flex h-[min(32rem,85dvh)] flex-col">
          <div className="flex items-center gap-3 bg-primary-900 px-5 py-3 text-white">
            <MessageCircle className="text-accent" />
            <h2 id="chat-title" className="flex-1 font-bold">Francesco Lucignano</h2>
            <button type="button" aria-label="Chiudi chat" className="p-2" onClick={() => panel.current?.close()}><X size={20} /></button>
          </div>
          <div ref={log} role="log" aria-label="Conversazione" className="flex-1 space-y-3 overflow-y-auto overscroll-contain bg-[#f7f8f3] p-4 leading-relaxed [overflow-wrap:anywhere]">
            <p className="rounded-2xl bg-white p-3">Ciao! Rispondo a domande sul CV e sui contatti di Francesco. Le domande restano in questo browser.</p>
            {questions.map((question, index) => {
              const reply = answer(question, new Date(), questions[index - 1])
              return (
                <div key={index} className="space-y-3">
                  <p className="ml-auto w-fit max-w-[90%] rounded-2xl bg-primary-900 px-4 py-2 text-white">{question}</p>
                  <div className="rounded-2xl bg-white p-3">
                    {reply.text}
                    {reply.links?.map(([label, url]) => (
                      <a key={url} href={url} className="block py-1 font-semibold underline underline-offset-2">{label}</a>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
          <div className="flex flex-wrap gap-2 px-4 pt-3">
            {['Contatti', 'Esperienza', 'Competenze', 'Formazione'].map(topic => (
              <button type="button" key={topic} className="rounded-full border border-primary-200 px-3 py-2 text-xs font-semibold hover:bg-accent" onClick={() => ask(topic)}>{topic}</button>
            ))}
          </div>
          <form className="flex gap-2 p-4" onSubmit={event => {
            event.preventDefault()
            ask(input.current?.value ?? '')
            event.currentTarget.reset()
          }}>
            <input ref={input} aria-label="Domanda su Francesco" placeholder="Scrivi una domanda…" maxLength={300} required className="min-w-0 flex-1 rounded-full border border-primary-200 px-4 text-base" />
            <button aria-label="Invia domanda" className="rounded-full bg-accent p-3"><Send size={20} /></button>
          </form>
        </div>
      </dialog>
    </>
  )
}
