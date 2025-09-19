"use client"

import { useEffect } from "react"

export function ChatWidget() {
  useEffect(() => {
    const script = document.createElement("script")
    script.type = "text/javascript"
    script.src = "https://cdn.voiceflow.com/widget-next/bundle.mjs"
    script.onload = () => {
      if (window.voiceflow) {
        window.voiceflow.chat.load({
          verify: { projectID: "68cb7c12d4b73f0bb089c661" },
          url: "https://general-runtime.voiceflow.com",
          versionID: "production",
          voice: {
            url: "https://runtime-api.voiceflow.com",
          },
        })
      }
    }
    document.body.appendChild(script)

    return () => {
      // Cleanup: remove script when component unmounts
      if (document.body.contains(script)) {
        document.body.removeChild(script)
      }
    }
  }, [])

  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8 relative">
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Chat with Our Trading Assistant
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Ask me anything about trading and get instant, helpful answers!
          </p>
        </div>
        {/* Centered Voiceflow Widget */}
        <div
          id="voiceflow-center-widget"
          className="fixed inset-0 flex items-center justify-center z-50"
        ></div>
      </div>
    </section>
  )
}