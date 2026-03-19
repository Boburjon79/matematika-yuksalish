"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Lock, Play } from "lucide-react"
import { cn } from "@/lib/utils"

interface LessonCardProps {
  title: string
  description: string
  isCompleted?: boolean
  isLocked?: boolean
  progress?: number
  onClick?: () => void
}

export function LessonCard({
  title,
  description,
  isCompleted = false,
  isLocked = false,
  progress = 0,
  onClick,
}: LessonCardProps) {
  return (
    <Card
      className={cn(
        "group relative overflow-hidden transition-all duration-300",
        isLocked ? "opacity-60" : "cursor-pointer hover:shadow-lg hover:-translate-y-1",
        isCompleted && "border-primary/50 bg-primary/5"
      )}
      onClick={!isLocked ? onClick : undefined}
    >
      {progress > 0 && !isCompleted && (
        <div className="absolute bottom-0 left-0 h-1 bg-primary/20 w-full">
          <div
            className="h-full bg-primary transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg font-semibold text-card-foreground">{title}</CardTitle>
          {isCompleted ? (
            <CheckCircle className="h-5 w-5 text-primary" />
          ) : isLocked ? (
            <Lock className="h-5 w-5 text-muted-foreground" />
          ) : (
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary opacity-0 transition-opacity group-hover:opacity-100">
              <Play className="h-4 w-4" />
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{description}</p>
        {!isLocked && (
          <Button
            className="mt-4 w-full"
            variant={isCompleted ? "outline" : "default"}
            size="sm"
          >
            {isCompleted ? "Qayta o'rganish" : "Boshlash"}
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
