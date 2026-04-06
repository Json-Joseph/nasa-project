import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { QuizQuestion } from '@/types'
import { postQuizScore } from '@/services/strapi'
import { Button } from '@/components/ui/Button'

const LOCAL_FALLBACK: QuizQuestion[] = [
  {
    id: 1,
    question: 'Which planet is known as the Red Planet?',
    options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
    correctAnswer: 1,
  },
  {
    id: 2,
    question: 'What is the closest star to Earth (after the Sun)?',
    options: ['Proxima Centauri', 'Sirius', 'Betelgeuse', 'Polaris'],
    correctAnswer: 0,
  },
  {
    id: 3,
    question: 'What force keeps planets in orbit around the Sun?',
    options: ['Magnetism', 'Gravity', 'Friction', 'Dark energy'],
    correctAnswer: 1,
  },
]

export function QuizGame({ questions }: { questions: QuizQuestion[] }) {
  const qs = questions.length ? questions : LOCAL_FALLBACK
  const [i, setI] = useState(0)
  const [score, setScore] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [done, setDone] = useState(false)
  const scoreRef = useRef(0)

  const q = qs[i]

  useEffect(() => {
    scoreRef.current = score
  }, [score])

  function choose(idx: number) {
    if (picked !== null || done) return
    setPicked(idx)
    if (idx === q.correctAnswer) {
      setScore((s) => {
        const n = s + 1
        scoreRef.current = n
        return n
      })
    }
  }

  function goNext() {
    if (picked === null) return
    setI((x) => x + 1)
    setPicked(null)
  }

  function finishQuiz() {
    if (picked === null) return
    setDone(true)
    void postQuizScore({ score: scoreRef.current, total: qs.length })
  }

  return (
    <div className="mx-auto max-w-xl">
      <AnimatePresence mode="wait">
        {!done ? (
          <motion.div
            key={q.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="rounded-2xl border border-white/10 bg-slate-900/50 p-6"
          >
            <p className="text-xs text-slate-500">
              Question {i + 1} / {qs.length}
            </p>
            <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg text-sky-100">{q.question}</h3>
            <ul className="mt-6 space-y-2">
              {q.options.map((opt, idx) => {
                const show = picked !== null
                const correct = idx === q.correctAnswer
                const wrong = show && picked === idx && !correct
                return (
                  <li key={opt}>
                    <button
                      type="button"
                      disabled={picked !== null}
                      onClick={() => choose(idx)}
                      className={`w-full rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                        show && correct
                          ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-100'
                          : wrong
                            ? 'border-rose-500/50 bg-rose-500/10 text-rose-100'
                            : 'border-white/10 bg-slate-950/40 text-slate-200 hover:border-sky-500/40'
                      }`}
                    >
                      {opt}
                    </button>
                  </li>
                )
              })}
            </ul>
            {picked !== null ? (
              <div className="mt-6 flex justify-end">
                <Button
                  type="button"
                  onClick={() => {
                    if (i + 1 >= qs.length) finishQuiz()
                    else goNext()
                  }}
                >
                  {i + 1 >= qs.length ? 'Finish' : 'Next'}
                </Button>
              </div>
            ) : null}
          </motion.div>
        ) : (
          <motion.div
            key="done"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center"
          >
            <p className="text-sm text-emerald-200/80">Quiz complete</p>
            <p className="mt-4 font-[family-name:var(--font-display)] text-4xl text-white">
              {score} / {qs.length}
            </p>
            <Button
              type="button"
              className="mt-6"
              onClick={() => {
                setI(0)
                setScore(0)
                setPicked(null)
                setDone(false)
              }}
            >
              Play again
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
