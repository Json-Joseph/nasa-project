import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Sparkles } from 'lucide-react'
import type { ChatMessage } from '@/types'
import { sendSpaceChat } from '@/services/aiChat'
import { Button } from '@/components/ui/Button'

const SUGGESTED = [
  'Why is Mars red?',
  'How does the ISS stay in orbit?',
  'What is a nebula?',
  'Could we live on Europa?',
]

export function ChatPanel() {
  const [mode, setMode] = useState<'simple' | 'standard'>('simple')
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '0',
      role: 'assistant',
      content:
        'Hi explorer! Ask me anything about space — planets, rockets, astronauts, black holes — I am here to help.',
    },
  ])
  const bottom = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function send() {
    const text = input.trim()
    if (!text || loading) return
    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: 'user', content: text }
    setMessages((m) => [...m, userMsg])
    setInput('')
    setLoading(true)
    try {
      const history = [...messages, userMsg].map((x) => ({ role: x.role, content: x.content }))
      const reply = await sendSpaceChat(history, mode)
      setMessages((m) => [...m, { id: crypto.randomUUID(), role: 'assistant', content: reply }])
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Something went wrong.'
      setMessages((m) => [...m, { id: crypto.randomUUID(), role: 'assistant', content: `Error: ${msg}` }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-4 lg:flex-row">
      <div className="lg:w-64 space-y-3">
        <p className="text-sm text-slate-400">Mode</p>
        <button
          type="button"
          onClick={() => setMode('simple')}
          className={`flex w-full items-center gap-2 rounded-xl border px-3 py-2 text-left text-sm ${
            mode === 'simple' ? 'border-amber-400/50 bg-amber-500/10 text-amber-100' : 'border-white/10 text-slate-300'
          }`}
        >
          <Sparkles className="h-4 w-4" />
          Explain Simply (kids)
        </button>
        <button
          type="button"
          onClick={() => setMode('standard')}
          className={`flex w-full items-center gap-2 rounded-xl border px-3 py-2 text-left text-sm ${
            mode === 'standard' ? 'border-sky-400/50 bg-sky-500/10 text-sky-100' : 'border-white/10 text-slate-300'
          }`}
        >
          Teen / standard
        </button>
        <div>
          <p className="mt-4 text-sm text-slate-400">Try asking</p>
          <ul className="mt-2 space-y-2">
            {SUGGESTED.map((q) => (
              <li key={q}>
                <button
                  type="button"
                  onClick={() => setInput(q)}
                  className="w-full rounded-lg border border-white/5 bg-slate-900/50 px-2 py-1.5 text-left text-xs text-slate-300 hover:border-sky-500/30"
                >
                  {q}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="glass flex min-h-[420px] flex-1 flex-col rounded-2xl border border-white/10">
        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          <AnimatePresence initial={false}>
            {messages.map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  m.role === 'user'
                    ? 'ml-auto bg-sky-600/25 text-sky-50'
                    : 'mr-auto bg-slate-800/60 text-slate-200'
                }`}
              >
                {m.content}
              </motion.div>
            ))}
          </AnimatePresence>
          {loading ? <p className="text-xs text-slate-500">Thinking…</p> : null}
          <div ref={bottom} />
        </div>
        <div className="border-t border-white/10 p-3">
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && void send()}
              placeholder="Ask about space…"
              className="flex-1 rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 outline-none ring-sky-500/30 placeholder:text-slate-600 focus:ring-2"
            />
            <Button type="button" onClick={() => void send()} disabled={loading}>
              <Send className="h-4 w-4" />
              Send
            </Button>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            For production, keep API keys on the server (Strapi or proxy). Demo replies work offline.
          </p>
        </div>
      </div>
    </div>
  )
}
