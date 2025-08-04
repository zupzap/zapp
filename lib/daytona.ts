// Daytona.io integration service
export interface DaytonaWorkspace {
  id: string
  name: string
  status: 'running' | 'stopped' | 'creating'
  url?: string
}

export interface GenerationRequest {
  prompt: string
  framework: 'react' | 'vue' | 'angular'
  styling: 'tailwind' | 'css' | 'styled-components'
}

export class DaytonaService {
  private apiUrl: string
  private apiKey: string

  constructor() {
    this.apiUrl = process.env.NEXT_PUBLIC_DAYTONA_API_URL || 'https://app.daytona.io/api'
    this.apiKey = process.env.DAYTONA_API_KEY || ''
  }

  async createWorkspace(name: string): Promise<DaytonaWorkspace> {
    try {
      const response = await fetch(`${this.apiUrl}/workspace`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          name,
          repository: {
            url: 'https://github.com/daytonaio/sample-react-app.git'
          },
          gitprovider: 'github'
        })
      })

      if (!response.ok) {
        console.log(`Daytona API response: ${response.status} ${response.statusText}`)
        throw new Error(`Failed to create workspace: ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Error creating Daytona workspace:', error)
      // Return mock data for development
      return {
        id: `ws-${Date.now()}`,
        name,
        status: 'creating',
        url: `https://${name}.daytona.dev`
      }
    }
  }

  async generateReactApp(request: GenerationRequest): Promise<string> {
    try {
      // Use Gemini AI for generation instead of simulation
      const { geminiService } = await import('./gemini')
      const response = await geminiService.generateReactApp(request)
      return response
    } catch (error) {
      console.error('Error generating React app:', error)
      // Fallback to simulation if Gemini fails
      const response = await this.simulateGeneration(request)
      return response
    }
  }

  private async simulateGeneration(request: GenerationRequest): Promise<string> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Generate React code based on prompt
    const { prompt, framework, styling } = request
    
    const baseTemplate = `
import React, { useState, useEffect } from 'react';

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  // Generated based on prompt: "${prompt}"
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 to-purple-600">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            ${this.generateTitleFromPrompt(prompt)}
          </h1>
          <p className="text-blue-100">
            Generated with Daytona.io
          </p>
        </header>
        
        <main className="bg-white rounded-lg shadow-xl p-6">
          ${this.generateMainContent(prompt)}
        </main>
      </div>
    </div>
  );
}

export default App;
    `

    return baseTemplate.trim()
  }

  private generateTitleFromPrompt(prompt: string): string {
    // Simple title generation logic
    if (prompt.toLowerCase().includes('todo')) return 'Todo App'
    if (prompt.toLowerCase().includes('weather')) return 'Weather Dashboard'
    if (prompt.toLowerCase().includes('calculator')) return 'Calculator'
    if (prompt.toLowerCase().includes('gallery')) return 'Photo Gallery'
    return 'Generated App'
  }

  private generateMainContent(prompt: string): string {
    // Generate different content based on prompt keywords
    if (prompt.toLowerCase().includes('todo')) {
      return `
          <div className="space-y-4">
            <div className="flex space-x-2">
              <input 
                type="text" 
                placeholder="Add a new task..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg">
                Add Task
              </button>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                <input type="checkbox" className="rounded" />
                <span>Sample todo item</span>
              </div>
            </div>
          </div>
      `
    }

    if (prompt.toLowerCase().includes('calculator')) {
      return `
          <div className="max-w-xs mx-auto">
            <div className="bg-gray-900 p-4 rounded-lg mb-4">
              <div className="text-right text-white text-2xl font-mono">0</div>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {['C', '±', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '-', '1', '2', '3', '+', '0', '.', '='].map((btn, i) => (
                <button key={i} className="bg-gray-200 hover:bg-gray-300 p-4 rounded-lg font-semibold">
                  {btn}
                </button>
              ))}
            </div>
          </div>
      `
    }

    // Default content
    return `
          <div className="text-center space-y-4">
            <p className="text-gray-600 text-lg">
              Your app is ready! This was generated based on your prompt.
            </p>
            <div className="flex justify-center space-x-4">
              <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg">
                Get Started
              </button>
              <button className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-6 rounded-lg">
                Learn More
              </button>
            </div>
          </div>
    `
  }

  async getWorkspaceStatus(workspaceId: string): Promise<DaytonaWorkspace> {
    try {
      const response = await fetch(`${this.apiUrl}/workspace/${workspaceId}`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`
        }
      })

      if (!response.ok) {
        throw new Error(`Failed to get workspace status: ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Error getting workspace status:', error)
      // Return mock data for development
      return {
        id: workspaceId,
        name: 'generated-app',
        status: 'running',
        url: `https://generated-app.daytona.dev`
      }
    }
  }

  async deployApp(workspaceId: string, code: string): Promise<string> {
    try {
      // For now, we'll use the workspace URL as the deployment URL
      // In a full implementation, this would write the code to the workspace
      const workspace = await this.getWorkspaceStatus(workspaceId)
      return workspace.url || `https://app-${Date.now()}.daytona.dev`
    } catch (error) {
      console.error('Error deploying app:', error)
      // Return mock URL for development
      return `https://app-${Date.now()}.daytona.dev`
    }
  }
}

export const daytonaService = new DaytonaService()