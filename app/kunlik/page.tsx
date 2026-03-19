"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { QuizCard } from "@/components/quiz-card"
import { ProgressStats } from "@/components/progress-stats"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Target, Calendar, Trophy, RotateCcw, CheckCircle } from "lucide-react"
import { dailyTasks } from "@/lib/lessons-data"

export default function KunlikPage() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [correctAnswers, setCorrectAnswers] = useState(0)
  const [wrongAnswers, setWrongAnswers] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)
  const [answeredQuestions, setAnsweredQuestions] = useState<number[]>([])

  const today = new Date().toLocaleDateString("uz-UZ", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  const handleCorrect = () => {
    if (!answeredQuestions.includes(currentIndex)) {
      setCorrectAnswers((prev) => prev + 1)
      setAnsweredQuestions((prev) => [...prev, currentIndex])
    }
  }

  const handleIncorrect = () => {
    if (!answeredQuestions.includes(currentIndex)) {
      setWrongAnswers((prev) => prev + 1)
      setAnsweredQuestions((prev) => [...prev, currentIndex])
    }
  }

  const handleNext = () => {
    if (currentIndex < dailyTasks.length - 1) {
      setCurrentIndex((prev) => prev + 1)
    } else {
      setIsCompleted(true)
    }
  }

  const handleReset = () => {
    setCurrentIndex(0)
    setCorrectAnswers(0)
    setWrongAnswers(0)
    setIsCompleted(false)
    setAnsweredQuestions([])
  }

  const progress = ((currentIndex + (answeredQuestions.includes(currentIndex) ? 1 : 0)) / dailyTasks.length) * 100

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-3xl px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/20">
              <Target className="h-5 w-5 text-accent-foreground" />
            </div>
            <h1 className="text-3xl font-bold text-foreground">Kunlik topshiriq</h1>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{today}</span>
          </div>
        </div>

        {/* Progress Stats */}
        <div className="mb-8">
          <ProgressStats
            streak={correctAnswers}
            totalCorrect={correctAnswers}
            totalQuestions={correctAnswers + wrongAnswers}
            level={Math.floor(correctAnswers / 3) + 1}
          />
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">
              Savol {currentIndex + 1} / {dailyTasks.length}
            </span>
            <span className="text-sm text-muted-foreground">
              {Math.round(progress)}% yakunlandi
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {!isCompleted ? (
          <>
            {/* Quiz Card */}
            <QuizCard
              key={currentIndex}
              question={dailyTasks[currentIndex].question}
              correctAnswer={dailyTasks[currentIndex].answer}
              onCorrect={handleCorrect}
              onIncorrect={handleIncorrect}
            />

            {/* Navigation */}
            <div className="mt-6 flex justify-end">
              <Button onClick={handleNext} size="lg">
                {currentIndex < dailyTasks.length - 1 ? "Keyingi savol" : "Yakunlash"}
              </Button>
            </div>
          </>
        ) : (
          /* Completion Card */
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Trophy className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Bugungi topshiriq yakunlandi!
              </h2>
              <p className="text-muted-foreground mb-6">
                Siz {dailyTasks.length} ta savoldan {correctAnswers} tasiga to'g'ri javob berdingiz.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="rounded-lg bg-primary/10 p-4">
                  <div className="flex items-center justify-center gap-2 text-primary">
                    <CheckCircle className="h-5 w-5" />
                    <span className="text-2xl font-bold">{correctAnswers}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{"To'g'ri"}</p>
                </div>
                <div className="rounded-lg bg-destructive/10 p-4">
                  <div className="flex items-center justify-center gap-2 text-destructive">
                    <span className="text-2xl font-bold">{wrongAnswers}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{"Noto'g'ri"}</p>
                </div>
              </div>

              <Button onClick={handleReset} size="lg" className="w-full">
                <RotateCcw className="mr-2 h-4 w-4" />
                Qaytadan boshlash
              </Button>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
