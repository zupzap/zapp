'use client'

import React, { useState } from 'react'
import PromptInput from '../components/PromptInput'
import GenerationView from '../components/GenerationView'
import AppPreview from '../components/AppPreview'
import ChatInterface from '../components/ChatInterface'

export default function Home() {
    const [currentView, setCurrentView] = useState<'prompt' | 'generation' | 'preview'>('prompt')
    const [generatedCode, setGeneratedCode] = useState('')
    const [appPrompt, setAppPrompt] = useState('')
    const [isGenerating, setIsGenerating] = useState(false)

    const handlePromptSubmit = async (prompt: string) => {
        setAppPrompt(prompt)
        setCurrentView('generation')
        setIsGenerating(true)

        try {
            const response = await fetch('/api/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    prompt,
                    framework: 'react',
                    styling: 'tailwind'
                })
            })

            const data = await response.json()

            if (data.success) {
                setGeneratedCode(data.code)
                setCurrentView('preview')
            } else {
                console.error('Generation failed:', data.error)
                // Fallback to a simple component
                setGeneratedCode(`
import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-xl p-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Generated React App
        </h1>
        <p className="text-gray-600 mb-4">
          Prompt: "${prompt}"
        </p>
        <p className="text-red-500">
          Generation failed, but here's a basic template to get you started!
        </p>
      </div>
    </div>
  );
}

export default App;
        `)
                setCurrentView('preview')
            }
        } catch (error) {
            console.error('Error generating app:', error)
            setGeneratedCode(`
import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-xl p-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Error Generating App
        </h1>
        <p className="text-gray-600 mb-4">
          Prompt: "${prompt}"
        </p>
        <p className="text-red-500">
          There was an error generating your app. Please try again.
        </p>
      </div>
    </div>
  );
}

export default App;
      `)
            setCurrentView('preview')
        } finally {
            setIsGenerating(false)
        }
    }

    const handleBackToPrompt = () => {
        setCurrentView('prompt')
        setGeneratedCode('')
        setAppPrompt('')
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {currentView === 'prompt' && (
                <PromptInput onSubmit={handlePromptSubmit} />
            )}

            {currentView === 'generation' && (
                <GenerationView
                    prompt={appPrompt}
                    isGenerating={isGenerating}
                    onBack={handleBackToPrompt}
                />
            )}

            {currentView === 'preview' && (
                <div className="flex h-screen">
                    <div className="flex-1">
                        <AppPreview
                            code={generatedCode}
                            prompt={appPrompt}
                            onBack={handleBackToPrompt}
                        />
                    </div>
                    <div className="w-80 border-l border-gray-200">
                        <ChatInterface
                            onCodeUpdate={setGeneratedCode}
                            currentCode={generatedCode}
                        />
                    </div>
                </div>
            )}
        </div>
    )
}