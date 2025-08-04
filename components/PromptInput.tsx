'use client'

import React, { useState } from 'react'
import { Send, Sparkles } from 'lucide-react'

interface PromptInputProps {
  onSubmit: (prompt: string) => void
}

export default function PromptInput({ onSubmit }: PromptInputProps) {
  const [prompt, setPrompt] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (prompt.trim()) {
      onSubmit(prompt.trim())
    }
  }

  const examplePrompts = [
    "Create a todo app with add, delete, and mark complete functionality",
    "Build a weather dashboard with current conditions and forecast",
    "Make a simple calculator with basic arithmetic operations",
    "Create a photo gallery with grid layout and lightbox view"
  ]

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="w-8 h-8 text-primary mr-2" />
            <h1 className="text-4xl font-bold text-gray-900">React App Generator</h1>
          </div>
          <p className="text-xl text-gray-600">
            Describe your app idea and watch it come to life
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mb-8">
          <div className="relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the React app you want to create..."
              className="w-full h-32 p-4 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            />
            <button
              type="submit"
              disabled={!prompt.trim()}
              className="absolute bottom-4 right-4 bg-primary hover:bg-primary/90 disabled:bg-gray-300 text-white p-2 rounded-lg transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </form>

        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Try these examples:</h3>
          <div className="grid gap-3">
            {examplePrompts.map((example, index) => (
              <button
                key={index}
                onClick={() => setPrompt(example)}
                className="text-left p-3 border border-gray-200 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors"
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}