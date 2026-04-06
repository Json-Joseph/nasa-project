import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { fetchQuizQuestions } from '@/services/strapi'
import type { QuizQuestion } from '@/types'
import { QuizGame } from '@/features/quiz/QuizGame'

export function QuizPage() {
  const [questions, setQuestions] = useState<QuizQuestion[]>([])

  useEffect(() => {
    void fetchQuizQuestions().then(setQuestions)
  }, [])

  return (
    <div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="font-[family-name:var(--font-display)] text-3xl text-white">Space quiz</h1>
        <p className="mt-2 max-w-2xl text-slate-400">
          Answer multiple choice questions — scores can post to Strapi when the quiz-score collection exists.
        </p>
      </motion.div>
      <div className="mt-10">
        <QuizGame questions={questions} />
      </div>
    </div>
  )
}
