import { motion } from 'framer-motion'
import { ChatPanel } from '@/features/ai-chat/ChatPanel'

export function AiChatPage() {
  return (
    <div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="font-[family-name:var(--font-display)] text-3xl text-white">AI space assistant</h1>
        <p className="mt-2 max-w-2xl text-slate-400">
          Ask questions about planets, missions, and physics. Enable OpenAI via environment variables for full
          completions; offline-friendly demo replies are included.
        </p>
      </motion.div>
      <div className="mt-8">
        <ChatPanel />
      </div>
    </div>
  )
}
