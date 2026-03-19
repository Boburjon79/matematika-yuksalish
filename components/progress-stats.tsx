"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Flame, Trophy, Target, Zap } from "lucide-react"

interface ProgressStatsProps {
  streak: number
  totalCorrect: number
  totalQuestions: number
  level: number
}

export function ProgressStats({
  streak,
  totalCorrect,
  totalQuestions,
  level,
}: ProgressStatsProps) {
  const accuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0

  const stats = [
    {
      label: "Ketma-ketlik",
      value: streak,
      icon: Flame,
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
    {
      label: "Aniqlik",
      value: `${accuracy}%`,
      icon: Target,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      label: "Daraja",
      value: level,
      icon: Trophy,
      color: "text-amber-500",
      bgColor: "bg-amber-500/10",
    },
    {
      label: "Ball",
      value: totalCorrect * 10,
      icon: Zap,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.label} className="border-0 shadow-sm">
            <CardContent className="flex items-center gap-3 p-4">
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${stat.bgColor}`}>
                <Icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
