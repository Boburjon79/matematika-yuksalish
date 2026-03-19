"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CheckCircle, XCircle, ArrowRight, RotateCcw } from "lucide-react"
import { cn } from "@/lib/utils"

interface QuizCardProps {
  question: string
  correctAnswer: number
  hint?: string
  onCorrect?: () => void
  onIncorrect?: () => void
}

export function QuizCard({
  question,
  correctAnswer,
  hint,
  onCorrect,
  onIncorrect,
}: QuizCardProps) {
  const [userAnswer, setUserAnswer] = useState("")
  const [isChecked, setIsChecked] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)

  const handleCheck = () => {
    const correct = parseInt(userAnswer) === correctAnswer
    setIsCorrect(correct)
    setIsChecked(true)
    if (correct) {
      onCorrect?.()
    } else {
      onIncorrect?.()
    }
  }

  const handleReset = () => {
    setUserAnswer("")
    setIsChecked(false)
    setIsCorrect(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && userAnswer && !isChecked) {
      handleCheck()
    }
  }

  return (
    <Card
      className={cn(
        "transition-all duration-300",
        isChecked && isCorrect && "border-primary bg-primary/5",
        isChecked && !isCorrect && "border-destructive bg-destructive/5"
      )}
    >
      <CardHeader>
        <CardTitle className="text-xl font-medium text-card-foreground">
          {question}
        </CardTitle>
        {hint && !isChecked && (
          <p className="text-sm text-muted-foreground italic">Maslahat: {hint}</p>
        )}
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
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
            {!isChecked ? (
              <Button onClick={handleCheck} disabled={!userAnswer}>
                Tekshirish
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button variant="outline" onClick={handleReset}>
                <RotateCcw className="mr-2 h-4 w-4" />
                Qayta
              </Button>
            )}
          </div>

          {isChecked && (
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
                    {"Noto'g'ri. To'g'ri javob: "}{correctAnswer}
                  </span>
                </>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
