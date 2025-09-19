'use client'

import { useState, useEffect } from 'react'

interface SimulatedResponse {
  agents: number
  capabilities: string[]
  hours: number
}

const generateResponse = (input: string): SimulatedResponse => {
  const capabilities = [
    ['lead qualification', 'scheduling', 'reporting'],
    ['customer support', 'data analysis', 'workflow automation'],
    ['content generation', 'research', 'documentation'],
    ['code review', 'testing', 'deployment'],
    ['email management', 'calendar coordination', 'follow-ups'],
    ['inventory tracking', 'order processing', 'vendor communication'],
    ['social media monitoring', 'sentiment analysis', 'response drafting'],
    ['invoice processing', 'expense tracking', 'compliance checks'],
  ]

  const randomCapabilities = capabilities[Math.floor(Math.random() * capabilities.length)]
  const agentCount = Math.floor(Math.random() * 3) + 2 // 2-4 agents
  const hoursSaved = Math.floor(Math.random() * 40) + 20 // 20-59 hours

  return {
    agents: agentCount,
    capabilities: randomCapabilities,
    hours: hoursSaved,
  }
}

function TypewriterText({ text, isVisible }: { text: string; isVisible: boolean }) {
  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (!isVisible) {
      setDisplayText('')
      setCurrentIndex(0)
      return
    }

    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(text.slice(0, currentIndex + 1))
        setCurrentIndex(currentIndex + 1)
      }, 30)

      return () => clearTimeout(timeout)
    }
  }, [text, currentIndex, isVisible])

  return <span>{displayText}</span>
}

export default function AgentDemo() {
  const [input, setInput] = useState('')
  const [response, setResponse] = useState<SimulatedResponse | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [showResponse, setShowResponse] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    setIsLoading(true)
    setShowResponse(false)
    setResponse(null)

    // Simulate API delay
    setTimeout(() => {
      const simulatedResponse = generateResponse(input)
      setResponse(simulatedResponse)
      setIsLoading(false)
      setShowResponse(true)
    }, 1500)
  }

  const responseText = response
    ? `With just ${response.agents} agents doing ${response.capabilities.join(', ')}, we'll save you approximately ${response.hours} hours per month.`
    : ''

  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
            Try an AI Agent
          </h2>
          <p className="text-lg sm:text-xl font-body text-foreground/80 max-w-[600px] mx-auto mb-8">
            Describe your problem and see how our agents could solve it.
          </p>
        </div>

        <div className="bg-matrix-900/10 border border-matrix-500/20 rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="challenge-input" className="sr-only">
                Describe your challenge
              </label>
              <textarea
                id="challenge-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="What challenge are you facing?"
                rows={4}
                className="w-full px-4 py-3 bg-background border border-matrix-500/30 rounded-lg text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-matrix-500 focus:border-transparent resize-none font-body"
                disabled={isLoading}
              />
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="px-8 py-3 bg-matrix-500 hover:bg-matrix-400 disabled:bg-matrix-500/50 disabled:cursor-not-allowed text-black font-semibold rounded-lg transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-matrix-500 focus:ring-offset-2 focus:ring-offset-background"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                    Analyzing...
                  </span>
                ) : (
                  'See the Solution'
                )}
              </button>
            </div>
          </form>

          {/* Response area with aria-live for accessibility */}
          <div
            className="mt-8"
            aria-live="polite"
            aria-label="Agent solution response"
          >
            {showResponse && response && (
              <div className="bg-matrix-500/10 border border-matrix-500/30 rounded-lg p-6 animate-in fade-in duration-500">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-matrix-500 rounded-full flex items-center justify-center">
                      <svg
                        className="w-4 h-4 text-black"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
                        />
                      </svg>
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-lg font-body text-foreground/90 leading-relaxed">
                      <TypewriterText text={responseText} isVisible={showResponse} />
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}