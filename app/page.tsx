"use client"

import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Brain, Calculator, Target, ArrowRight, Sparkles, Trophy, Users } from "lucide-react"

const features = [
  {
    title: "Darslar",
    description: "Bosqichma-bosqich matematika asoslarini o'rganing",
    icon: BookOpen,
    href: "/darslar",
    color: "bg-primary/10 text-primary",
  },
  {
    title: "Kunlik topshiriqlar",
    description: "Har kuni yangi misollar bilan mashq qiling",
    icon: Target,
    href: "/kunlik",
    color: "bg-accent/20 text-accent-foreground",
  },
  {
    title: "Mantiqiy savollar",
    description: "Mantiqiy fikrlashni rivojlantiring",
    icon: Brain,
    href: "/mantiq",
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    title: "Mental arifmetika",
    description: "Tezkor hisoblash ko'nikmalarini oshiring",
    icon: Calculator,
    href: "/mental",
    color: "bg-orange-500/10 text-orange-600",
  },
]

const stats = [
  { label: "Darslar", value: "8+", icon: BookOpen },
  { label: "Misollar", value: "100+", icon: Sparkles },
  { label: "O'quvchilar", value: "1000+", icon: Users },
  { label: "Yutuqlar", value: "50+", icon: Trophy },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
        
        <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
          <div className="flex flex-col items-center text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              <span>Matematikani oson o'rganing!</span>
            </div>

            <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-foreground md:text-6xl text-balance">
              Matematikani{" "}
              <span className="text-primary">0 dan 100 gacha</span>{" "}
              o'rganing
            </h1>

            <p className="mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
              Oddiy tushuntirishlar, qiziqarli misollar va interaktiv mashqlar orqali matematika asoslarini o'zlashtiring.
              Har bir dars qadam-baqadam tushuntirilgan.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link href="/darslar">
                <Button size="lg" className="h-12 px-8 text-base">
                  {"O'rganishni boshlash"}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/mental">
                <Button size="lg" variant="outline" className="h-12 px-8 text-base">
                  Mental arifmetika
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-card/50">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <div key={stat.label} className="flex items-center justify-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-foreground">{"O'rganish yo'llari"}</h2>
          <p className="mt-3 text-muted-foreground">
            O'zingizga mos usulni tanlang va matematikani o'rganishni boshlang
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <Link key={feature.href} href={feature.href}>
                <Card className="group h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <CardHeader>
                    <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${feature.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl text-card-foreground">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                    <div className="mt-4 flex items-center text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                      Boshlash
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-4 pb-16">
        <Card className="relative overflow-hidden border-0 bg-primary text-primary-foreground">
          <CardContent className="p-8 md:p-12">
            <div className="relative z-10 flex flex-col items-center text-center md:items-start md:text-left">
              <h2 className="text-2xl font-bold md:text-3xl text-balance">
                Bugun matematikani o'rganishni boshlang!
              </h2>
              <p className="mt-3 max-w-xl text-primary-foreground/80">
                Oddiy misollardan murakkab masalalargacha - barchasi tushunarli tilda tushuntirilgan.
              </p>
              <Link href="/darslar" className="mt-6">
                <Button size="lg" variant="secondary" className="h-12 px-8">
                  Birinchi darsni boshlash
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-primary-foreground/10" />
            <div className="absolute -bottom-8 -right-4 h-24 w-24 rounded-full bg-primary-foreground/5" />
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Calculator className="h-4 w-4" />
              </div>
              <span className="font-semibold text-foreground">Matematika Maktabi</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 Matematika Maktabi. Barcha huquqlar himoyalangan.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
