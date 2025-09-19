import { Card, CardContent } from "@/components/ui/card"
import { MessageCircle, BookOpen, TrendingUp } from "lucide-react"

const steps = [
  {
    icon: MessageCircle,
    title: "Ask Questions",
    description: "Simply type your trading questions in natural language. No complex jargon required.",
  },
  {
    icon: BookOpen,
    title: "Get Beginner-Friendly Answers",
    description: "Receive clear, easy-to-understand explanations tailored for beginners.",
  },
  {
    icon: TrendingUp,
    title: "Start Learning Trading Step by Step",
    description: "Build your knowledge progressively with personalized guidance and practical tips.",
  },
]

export function HowItWorksSection() {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">How It Works</h2>
      <p className="text-lg text-muted-foreground mb-12">Get started with trading in three simple steps</p>

      <div className="grid gap-8 sm:grid-cols-3">
        {steps.map((step, index) => (
          <Card key={index} className="relative transition-all hover:shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary">
                <step.icon className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-3">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{step.description}</p>

              {/* Step number */}
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                  {index + 1}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
