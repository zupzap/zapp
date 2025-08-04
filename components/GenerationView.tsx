'use client'

import React from 'react'
import { ArrowLeft, Code, Loader2 } from 'lucide-react'

interface GenerationViewProps {
  prompt: string
  isGenerating: boolean
  onBack: () => void
}

export default function GenerationView({ prompt, isGenerating, onBack }: GenerationViewProps) {
  const steps = [
    { name: 'Analyzing prompt', completed: true },
    { name: 'Generating component structure', completed: true },
    { name: 'Creating React code', completed: isGenerating ? false : true },
    { name: 'Setting up styling', completed: isGenerating ? false : true },
    { name: 'Finalizing app', completed: isGenerating ? false : true },
  ]

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center mb-8">
          <button
            onClick={onBack}
            className="flex items-center text-gray-600 hover:text-gray-900 mr-4"
          >
            <ArrowLeft className="w-5 h-5 mr-1" />
            Back
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Generating Your App</h1>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Your Prompt:</h2>
          <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">{prompt}</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center mb-6">
            <Code className="w-6 h-6 text-primary mr-2" />
            <h2 className="text-lg font-semibold text-gray-900">Generation Progress</h2>
          </div>

          <div className="space-y-4">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center mr-3 ${
                  step.completed 
                    ? 'bg-green-500 text-white' 
                    : isGenerating && index === steps.findIndex(s => !s.completed)
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 text-gray-400'
                }`}>
                  {step.completed ? (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  ) : isGenerating && index === steps.findIndex(s => !s.completed) ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <span className="text-sm">{index + 1}</span>
                  )}
                </div>
                <span className={`${
                  step.completed ? 'text-gray-900' : 'text-gray-500'
                }`}>
                  {step.name}
                </span>
              </div>
            ))}
          </div>

          {isGenerating && (
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center">
                <Loader2 className="w-5 h-5 text-blue-500 animate-spin mr-2" />
                <span className="text-blue-700">
                  Generating your React app using Gemini 2.0 Flash AI model...
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}