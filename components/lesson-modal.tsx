"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { X, ArrowRight, ArrowLeft, CheckCircle } from "lucide-react"
import { QuizCard } from "./quiz-card"

interface Example {
  question: string
  answer: number
  explanation: string
}

interface LessonContent {
  title: string
  description: string
  explanation: string
  examples: Example[]
  quiz: { question: string; answer: number; hint?: string }[]
}

interface LessonModalProps {
  lesson: LessonContent
  onClose: () => void
  onComplete: () => void
}

export function LessonModal({ lesson, onClose, onComplete }: LessonModalProps) {
  const [step, setStep] = useState<"learn" | "examples" | "quiz">("learn")
  const [currentExampleIndex, setCurrentExampleIndex] = useState(0)
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0)
  const [correctAnswers, setCorrectAnswers] = useState(0)

  const handleQuizCorrect = () => {
    setCorrectAnswers((prev) => prev + 1)
  }

  const handleNextQuiz = () => {
    if (currentQuizIndex < lesson.quiz.length - 1) {
      setCurrentQuizIndex((prev) => prev + 1)
    } else {
      onComplete()
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-card shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="p-6">
          {/* Progress indicator */}
          <div className="mb-6 flex gap-2">
            {["learn", "examples", "quiz"].map((s, i) => (
              <div
                key={s}
                className={`h-2 flex-1 rounded-full transition-colors ${
                  (step === "learn" && i === 0) ||
                  (step === "examples" && i <= 1) ||
                  (step === "quiz" && i <= 2)
                    ? "bg-primary"
                    : "bg-muted"
                }`}
              />
            ))}
          </div>

          {step === "learn" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-card-foreground">{lesson.title}</h2>
                <p className="mt-2 text-muted-foreground">{lesson.description}</p>
              </div>

              <Card className="border-primary/20 bg-primary/5">
                <CardContent className="p-6">
                  <div className="prose prose-sm max-w-none text-card-foreground">
                    {lesson.explanation.split("\n").map((line, i) => (
                      <p key={i} className="mb-2">{line}</p>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Button onClick={() => setStep("examples")} className="w-full">
                Misollarni ko'rish
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          )}

          {step === "examples" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-card-foreground">Misollar</h2>
                <p className="mt-2 text-muted-foreground">
                  Misol {currentExampleIndex + 1} / {lesson.examples.length}
                </p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl text-card-foreground">
                    {lesson.examples[currentExampleIndex].question} = {lesson.examples[currentExampleIndex].answer}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {lesson.examples[currentExampleIndex].explanation}
                  </p>
                </CardContent>
              </Card>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setCurrentExampleIndex((prev) => Math.max(0, prev - 1))}
                  disabled={currentExampleIndex === 0}
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Oldingi
                </Button>
                {currentExampleIndex < lesson.examples.length - 1 ? (
                  <Button
                    className="flex-1"
                    onClick={() => setCurrentExampleIndex((prev) => prev + 1)}
                  >
                    Keyingi misol
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                ) : (
                  <Button className="flex-1" onClick={() => setStep("quiz")}>
                    Testga o'tish
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          )}

          {step === "quiz" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-card-foreground">Bilimingizni tekshiring</h2>
                <p className="mt-2 text-muted-foreground">
                  Savol {currentQuizIndex + 1} / {lesson.quiz.length} | To'g'ri javoblar: {correctAnswers}
                </p>
              </div>

              <QuizCard
                key={currentQuizIndex}
                question={lesson.quiz[currentQuizIndex].question}
                correctAnswer={lesson.quiz[currentQuizIndex].answer}
                hint={lesson.quiz[currentQuizIndex].hint}
                onCorrect={handleQuizCorrect}
              />

              <Button onClick={handleNextQuiz} className="w-full">
                {currentQuizIndex < lesson.quiz.length - 1 ? (
                  <>
                    Keyingi savol
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                ) : (
                  <>
                    Yakunlash
                    <CheckCircle className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
