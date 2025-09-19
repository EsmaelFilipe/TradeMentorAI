import { Button } from "@/components/ui/button"
import { ChatWidget } from "@/components/chat-widget"
import { MarketDataGrid } from "@/components/market-data-grid"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { Header } from "@/components/header"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-background to-secondary/20 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            Hello Clésio, I'm Your Beginner-Friendly Trading Assistant
          </h1>
          <p className="mt-6 text-pretty text-lg leading-8 text-muted-foreground sm:text-xl">
            Ask anything about trading and get simple, clear answers. Start your trading journey with confidence.
          </p>
          <div className="mt-10">
            <Button size="lg" className="px-8 py-3 text-lg font-semibold">
              Start Chatting
            </Button>
          </div>
        </div>
      </section>

      {/* Chatbot Section */}
      <section id="features" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <ChatWidget />
        </div>
      </section>

      {/* Daily Trading Info Section */}
      <section className="bg-secondary/30 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Live Market Data</h2>
            <p className="mt-4 text-lg text-muted-foreground">Stay updated with real-time market information</p>
          </div>
          <MarketDataGrid />
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <HowItWorksSection />
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-accent px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="flex space-x-8">
              <a href="#" className="text-accent-foreground hover:text-primary transition-colors">
                About
              </a>
              <a href="#" className="text-accent-foreground hover:text-primary transition-colors">
                FAQ
              </a>
              <a href="#" className="text-accent-foreground hover:text-primary transition-colors">
                Contact
              </a>
            </div>
            <p className="text-sm text-accent-foreground/70">© 2024 Trading Assistant. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
