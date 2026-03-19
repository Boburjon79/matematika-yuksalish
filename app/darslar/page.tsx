"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { LessonCard } from "@/components/lesson-card"
import { LessonModal } from "@/components/lesson-modal"
import { ProgressStats } from "@/components/progress-stats"
import { lessonsData } from "@/lib/lessons-data"
import { BookOpen } from "lucide-react"

export default function DarslarPage() {
  const [selectedLesson, setSelectedLesson] = useState<typeof lessonsData[0] | null>(null)
  const [completedLessons, setCompletedLessons] = useState<string[]>([])
  const [stats, setStats] = useState({
    streak: 0,
    totalCorrect: 0,
    totalQuestions: 0,
    level: 1,
  })

  const handleLessonComplete = () => {
    if (selectedLesson && !completedLessons.includes(selectedLesson.id)) {
      setCompletedLessons([...completedLessons, selectedLesson.id])
      setStats((prev) => ({
        ...prev,
        streak: prev.streak + 1,
        totalCorrect: prev.totalCorrect + 1,
        totalQuestions: prev.totalQuestions + 1,
        level: Math.floor((prev.totalCorrect + 1) / 3) + 1,
      }))
    }
    setSelectedLesson(null)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <BookOpen className="h-5 w-5 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-foreground">Darslar</h1>
          </div>
          <p className="text-muted-foreground">
            Har bir darsni o'rganib, bilimingizni mustahkamlang
          </p>
        </div>

        {/* Progress Stats */}
        <div className="mb-8">
          <ProgressStats
            streak={stats.streak}
            totalCorrect={stats.totalCorrect}
            totalQuestions={stats.totalQuestions}
            level={stats.level}
          />
        </div>

        {/* Lessons Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {lessonsData.map((lesson, index) => (
            <LessonCard
              key={lesson.id}
              title={lesson.title}
              description={lesson.description}
              isCompleted={completedLessons.includes(lesson.id)}
              isLocked={index > 0 && !completedLessons.includes(lessonsData[index - 1].id) && index > completedLessons.length}
              progress={completedLessons.includes(lesson.id) ? 100 : 0}
              onClick={() => setSelectedLesson(lesson)}
            />
          ))}
        </div>
      </main>

      {/* Lesson Modal */}
      {selectedLesson && (
        <LessonModal
          lesson={selectedLesson}
          onClose={() => setSelectedLesson(null)}
          onComplete={handleLessonComplete}
        />
      )}
    </div>
  )
}
