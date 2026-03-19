"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Brain, CheckCircle, XCircle, ArrowRight, Lightbulb, RotateCcw } from "lucide-react"
import { logicQuestions } from "@/lib/lessons-data"
import { cn } from "@/lib/utils"

export default function MantiqPage() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [userAnswer, setUserAnswer] = useState("")
  const [isChecked, setIsChecked] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [score, setScore] = useState(0)

  const currentQuestion = logicQuestions[currentIndex]

  const handleCheck = () => {
    const correct = parseInt(userAnswer) === currentQuestion.answer
    setIsCorrect(correct)
    setIsChecked(true)
    if (correct) {
      setScore((prev) => prev + 1)
    }
  }

  const handleNext = () => {
    if (currentIndex < logicQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1)
      setUserAnswer("")
      setIsChecked(false)
      setIsCorrect(false)
      setShowHint(false)
    }
  }

  const handleReset = () => {
    setCurrentIndex(0)
    setUserAnswer("")
    setIsChecked(false)
    setIsCorrect(false)
    setShowHint(false)
    setScore(0)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && userAnswer && !isChecked) {
      handleCheck()
    }
  }

  const progress = ((currentIndex + 1) / logicQuestions.length) * 100

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-3xl px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10">
              <Brain className="h-5 w-5 text-blue-600" />
            </div>
            <h1 className="text-3xl font-bold text-foreground">Mantiqiy savollar</h1>
          </div>
          <p className="text-muted-foreground">
            Mantiqiy fikrlash va muammolarni yechish ko'nikmalarini rivojlantiring
          </p>
        </div>

        {/* Score */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-primary/10 px-4 py-2">
              <span className="text-sm text-muted-foreground">Ball: </span>
              <span className="font-bold text-primary">{score}</span>
            </div>
            <div className="rounded-lg bg-muted px-4 py-2">
              <span className="text-sm text-muted-foreground">Savol: </span>
              <span className="font-bold text-foreground">{currentIndex + 1}/{logicQuestions.length}</span>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={handleReset}>
            <RotateCcw className="mr-2 h-4 w-4" />
            Qayta boshlash
          </Button>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="h-2 w-full rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-blue-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <Card className={cn(
          "transition-all duration-300",
          isChecked && isCorrect && "border-primary bg-primary/5",
          isChecked && !isCorrect && "border-destructive bg-destructive/5"
        )}>
          <CardHeader>
            <div className="flex items-start justify-between">
              <CardTitle className="text-xl leading-relaxed text-card-foreground">
                {currentQuestion.question}
              </CardTitle>
              {!isChecked && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowHint(!showHint)}
                  className="shrink-0"
                >
                  <Lightbulb className={cn("h-4 w-4", showHint && "text-amber-500")} />
                </Button>
              )}
            </div>
            {showHint && !isChecked && (
              <p className="mt-2 rounded-lg bg-amber-500/10 p-3 text-sm text-amber-700">
                Maslahat: {currentQuestion.hint}
              </p>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-3">
              <Input
                type="number"
                placeholder="Javobingizni kiriting..."
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isChecked}
                className="text-lg"
              />
              {!isChecked && (
                <Button onClick={handleCheck} disabled={!userAnswer}>
                  Tekshirish
                </Button>
              )}
            </div>

            {isChecked && (
              <div className="space-y-3">
                <div
                  className={cn(
                    "flex items-center gap-2 rounded-lg p-3",
                    isCorrect ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"
                  )}
                >
                  {isCorrect ? (
                    <>
                      <CheckCircle className="h-5 w-5" />
                      <span className="font-medium">{"To'g'ri! Barakalla!"}</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-5 w-5" />
                      <span className="font-medium">
                        {"Noto'g'ri. To'g'ri javob: "}{currentQuestion.answer}
                      </span>
                    </>
                  )}
                </div>
                <div className="rounded-lg bg-muted p-3">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">Tushuntirish: </span>
                    {currentQuestion.explanation}
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation */}
        {isChecked && currentIndex < logicQuestions.length - 1 && (
          <div className="mt-6 flex justify-end">
            <Button onClick={handleNext} size="lg">
              Keyingi savol
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        )}

        {isChecked && currentIndex === logicQuestions.length - 1 && (
          <Card className="mt-6 border-primary/20 bg-primary/5">
            <CardContent className="p-6 text-center">
              <h3 className="text-xl font-bold text-foreground mb-2">
                Barcha savollar yakunlandi!
              </h3>
              <p className="text-muted-foreground mb-4">
                Siz {logicQuestions.length} ta savoldan {score} tasiga to'g'ri javob berdingiz.
              </p>
              <Button onClick={handleReset}>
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
