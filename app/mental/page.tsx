"use client"

import { useState, useEffect, useCallback } from "react"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Calculator, Play, Pause, RotateCcw, Settings, Zap, Trophy, Clock, CheckCircle, XCircle } from "lucide-react"
import { cn } from "@/lib/utils"

type Operation = "+" | "-" | "×" | "÷"
type Difficulty = "easy" | "medium" | "hard"

interface Question {
  num1: number
  num2: number
  operation: Operation
  answer: number
}

const generateQuestion = (difficulty: Difficulty, operations: Operation[]): Question => {
  const operation = operations[Math.floor(Math.random() * operations.length)]
  let num1: number, num2: number, answer: number

  switch (difficulty) {
    case "easy":
      num1 = Math.floor(Math.random() * 10) + 1
      num2 = Math.floor(Math.random() * 10) + 1
      break
    case "medium":
      num1 = Math.floor(Math.random() * 50) + 10
      num2 = Math.floor(Math.random() * 20) + 1
      break
    case "hard":
      num1 = Math.floor(Math.random() * 100) + 20
      num2 = Math.floor(Math.random() * 50) + 10
      break
  }

  switch (operation) {
    case "+":
      answer = num1 + num2
      break
    case "-":
      if (num1 < num2) [num1, num2] = [num2, num1]
      answer = num1 - num2
      break
    case "×":
      num1 = Math.floor(Math.random() * (difficulty === "easy" ? 10 : difficulty === "medium" ? 12 : 15)) + 1
      num2 = Math.floor(Math.random() * (difficulty === "easy" ? 10 : difficulty === "medium" ? 12 : 15)) + 1
      answer = num1 * num2
      break
    case "÷":
      num2 = Math.floor(Math.random() * (difficulty === "easy" ? 10 : difficulty === "medium" ? 12 : 15)) + 1
      answer = Math.floor(Math.random() * (difficulty === "easy" ? 10 : difficulty === "medium" ? 12 : 15)) + 1
      num1 = num2 * answer
      break
  }

  return { num1, num2, operation, answer }
}

export default function MentalPage() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [showSettings, setShowSettings] = useState(true)
  const [difficulty, setDifficulty] = useState<Difficulty>("easy")
  const [operations, setOperations] = useState<Operation[]>(["+", "-"])
  const [timeLimit, setTimeLimit] = useState(60)
  const [timeLeft, setTimeLeft] = useState(60)
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null)
  const [userAnswer, setUserAnswer] = useState("")
  const [score, setScore] = useState(0)
  const [totalQuestions, setTotalQuestions] = useState(0)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null)

  const newQuestion = useCallback(() => {
    setCurrentQuestion(generateQuestion(difficulty, operations))
    setUserAnswer("")
    setFeedback(null)
  }, [difficulty, operations])

  const startGame = () => {
    setIsPlaying(true)
    setShowSettings(false)
    setTimeLeft(timeLimit)
    setScore(0)
    setTotalQuestions(0)
    setStreak(0)
    newQuestion()
  }

  const endGame = useCallback(() => {
    setIsPlaying(false)
    if (streak > bestStreak) {
      setBestStreak(streak)
    }
  }, [streak, bestStreak])

  const resetGame = () => {
    setIsPlaying(false)
    setShowSettings(true)
    setTimeLeft(timeLimit)
    setScore(0)
    setTotalQuestions(0)
    setStreak(0)
    setCurrentQuestion(null)
    setFeedback(null)
  }

  const checkAnswer = () => {
    if (!currentQuestion || !userAnswer) return

    const isCorrect = parseInt(userAnswer) === currentQuestion.answer
    setTotalQuestions((prev) => prev + 1)
    setFeedback(isCorrect ? "correct" : "wrong")

    if (isCorrect) {
      setScore((prev) => prev + 1)
      setStreak((prev) => prev + 1)
    } else {
      if (streak > bestStreak) {
        setBestStreak(streak)
      }
      setStreak(0)
    }

    setTimeout(() => {
      newQuestion()
    }, 500)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && userAnswer) {
      checkAnswer()
    }
  }

  const toggleOperation = (op: Operation) => {
    if (operations.includes(op)) {
      if (operations.length > 1) {
        setOperations(operations.filter((o) => o !== op))
      }
    } else {
      setOperations([...operations, op])
    }
  }

  useEffect(() => {
    let timer: NodeJS.Timeout
    if (isPlaying && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    } else if (timeLeft === 0 && isPlaying) {
      endGame()
    }
    return () => clearInterval(timer)
  }, [isPlaying, timeLeft, endGame])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const accuracy = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-3xl px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10">
              <Calculator className="h-5 w-5 text-orange-600" />
            </div>
            <h1 className="text-3xl font-bold text-foreground">Mental arifmetika</h1>
          </div>
          <p className="text-muted-foreground">
            Tezkor hisoblash ko'nikmalarini mashq qiling va takomillashtiring
          </p>
        </div>

        {showSettings ? (
          /* Settings */
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-card-foreground">
                <Settings className="h-5 w-5" />
                O'yin sozlamalari
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Difficulty */}
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Qiyinlik darajasi
                </label>
                <div className="flex gap-2">
                  {[
                    { value: "easy", label: "Oson", desc: "1-10" },
                    { value: "medium", label: "O'rta", desc: "10-50" },
                    { value: "hard", label: "Qiyin", desc: "20-100" },
                  ].map((d) => (
                    <Button
                      key={d.value}
                      variant={difficulty === d.value ? "default" : "outline"}
                      onClick={() => setDifficulty(d.value as Difficulty)}
                      className="flex-1 flex-col h-auto py-3"
                    >
                      <span>{d.label}</span>
                      <span className="text-xs opacity-70">{d.desc}</span>
                    </Button>
                  ))}
                </div>
              </div>

              {/* Operations */}
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Amallar
                </label>
                <div className="flex gap-2">
                  {["+", "-", "×", "÷"].map((op) => (
                    <Button
                      key={op}
                      variant={operations.includes(op as Operation) ? "default" : "outline"}
                      onClick={() => toggleOperation(op as Operation)}
                      className="flex-1 text-xl"
                    >
                      {op}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Time */}
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Vaqt (soniya)
                </label>
                <div className="flex gap-2">
                  {[30, 60, 90, 120].map((t) => (
                    <Button
                      key={t}
                      variant={timeLimit === t ? "default" : "outline"}
                      onClick={() => {
                        setTimeLimit(t)
                        setTimeLeft(t)
                      }}
                      className="flex-1"
                    >
                      {t}s
                    </Button>
                  ))}
                </div>
              </div>

              <Button onClick={startGame} size="lg" className="w-full">
                <Play className="mr-2 h-5 w-5" />
                Boshlash
              </Button>
            </CardContent>
          </Card>
        ) : !isPlaying ? (
          /* Results */
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Trophy className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Vaqt tugadi!
              </h2>
              <p className="text-muted-foreground mb-6">
                Ajoyib natija! Statistikangizni ko'ring.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="rounded-lg bg-card p-4 text-center">
                  <div className="text-3xl font-bold text-primary">{score}</div>
                  <p className="text-sm text-muted-foreground">{"To'g'ri javoblar"}</p>
                </div>
                <div className="rounded-lg bg-card p-4 text-center">
                  <div className="text-3xl font-bold text-foreground">{accuracy}%</div>
                  <p className="text-sm text-muted-foreground">Aniqlik</p>
                </div>
                <div className="rounded-lg bg-card p-4 text-center">
                  <div className="text-3xl font-bold text-orange-500">{bestStreak}</div>
                  <p className="text-sm text-muted-foreground">Eng yaxshi ketma-ketlik</p>
                </div>
                <div className="rounded-lg bg-card p-4 text-center">
                  <div className="text-3xl font-bold text-foreground">{totalQuestions}</div>
                  <p className="text-sm text-muted-foreground">Jami savollar</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Button onClick={startGame} className="flex-1">
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Qayta o'ynash
                </Button>
                <Button onClick={resetGame} variant="outline" className="flex-1">
                  <Settings className="mr-2 h-4 w-4" />
                  Sozlamalar
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          /* Game */
          <div className="space-y-6">
            {/* Stats Bar */}
            <div className="flex items-center justify-between rounded-xl bg-card p-4 shadow-sm">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <span className={cn(
                  "text-2xl font-bold",
                  timeLeft <= 10 ? "text-destructive" : "text-foreground"
                )}>
                  {formatTime(timeLeft)}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <div className="text-xl font-bold text-primary">{score}</div>
                  <div className="text-xs text-muted-foreground">Ball</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center gap-1">
                    <Zap className="h-4 w-4 text-orange-500" />
                    <span className="text-xl font-bold text-orange-500">{streak}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">Ketma-ket</div>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={endGame}>
                <Pause className="h-4 w-4" />
              </Button>
            </div>

            {/* Question */}
            {currentQuestion && (
              <Card className={cn(
                "transition-all duration-200",
                feedback === "correct" && "border-primary bg-primary/5",
                feedback === "wrong" && "border-destructive bg-destructive/5"
              )}>
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <div className="text-5xl font-bold text-foreground mb-2">
                      {currentQuestion.num1} {currentQuestion.operation} {currentQuestion.num2} = ?
                    </div>
                    {feedback && (
                      <div className={cn(
                        "flex items-center justify-center gap-2",
                        feedback === "correct" ? "text-primary" : "text-destructive"
                      )}>
                        {feedback === "correct" ? (
                          <><CheckCircle className="h-5 w-5" /> {"To'g'ri!"}</>
                        ) : (
                          <><XCircle className="h-5 w-5" /> {"Noto'g'ri: "}{currentQuestion.answer}</>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex gap-3 max-w-md mx-auto">
                    <Input
                      type="number"
                      placeholder="Javob..."
                      value={userAnswer}
                      onChange={(e) => setUserAnswer(e.target.value)}
                      onKeyDown={handleKeyDown}
                      className="text-center text-2xl h-14"
                      autoFocus
                    />
                    <Button onClick={checkAnswer} disabled={!userAnswer} size="lg" className="h-14 px-8">
                      Tekshir
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
