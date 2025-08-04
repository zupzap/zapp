import { GoogleGenAI } from '@google/genai'

export interface GenerationRequest {
  prompt: string
  framework: 'react' | 'vue' | 'angular'
  styling: 'tailwind' | 'css' | 'styled-components'
}

export class GeminiService {
  private genAI: GoogleGenAI

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not configured')
    }
    
    this.genAI = new GoogleGenAI({
      apiKey: apiKey
    })
  }

  async generateReactApp(request: GenerationRequest): Promise<string> {
    const { prompt } = request

    const systemPrompt = `You are an expert React developer. Generate a complete, functional React component based on the user's prompt.

REQUIREMENTS:
- Create a single React functional component named "App"
- Use modern React hooks (useState, useEffect, etc.)
- Use Tailwind CSS for styling
- Make it fully interactive and functional
- Include proper error handling where needed
- Make the UI beautiful and responsive
- Include proper accessibility attributes

CRITICAL CONSTRAINTS:
- Return ONLY the React component code as a function declaration
- Do not include imports for React (they will be added automatically)
- Do not include export statements
- Use className instead of class
- Use plain JavaScript syntax (NO TypeScript types, NO type annotations)
- Make sure all interactive elements work properly
- Use modern ES6+ syntax
- Start with "function App() {" and end with "}"
- Do NOT use any undefined variables or references
- Do NOT include any markdown code blocks or formatting

EXAMPLE FORMAT:
function App() {
  const [count, setCount] = useState(0);
  
  return (
    <div className="p-4">
      <h1>My App</h1>
      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>
    </div>
  );
}

USER PROMPT: ${prompt}

Generate a complete React component that fulfills this request. Return ONLY the function code, nothing else:`

    try {
      const result = await this.genAI.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: [{
          role: 'user',
          parts: [{ text: systemPrompt }]
        }]
      })

      let generatedCode = result.candidates?.[0]?.content?.parts?.[0]?.text || ''

      // Clean up the response to ensure it's valid React code
      generatedCode = this.cleanGeneratedCode(generatedCode)
      
      return generatedCode
    } catch (error) {
      console.error('Error generating with Gemini:', error)
      throw new Error('Failed to generate React app with Gemini AI')
    }
  }

  async refineApp(currentCode: string, refinementPrompt: string): Promise<string> {
    const systemPrompt = `You are an expert React developer. The user has a React component and wants to modify it.

CURRENT CODE:
\`\`\`jsx
${currentCode}
\`\`\`

USER REQUEST: ${refinementPrompt}

REQUIREMENTS:
- Modify the existing React component based on the user's request
- Maintain the existing functionality unless specifically asked to change it
- Use Tailwind CSS for any new styling
- Keep the component name as "App"
- Return ONLY the modified React component code
- Do not include imports or exports
- Ensure the code is fully functional and interactive

Generate the updated React component:`

    try {
      const result = await this.genAI.models.generateContent({
        model: 'gemini-2.0-flash-exp',
        contents: [{
          role: 'user',
          parts: [{ text: systemPrompt }]
        }]
      })

      let refinedCode = result.candidates?.[0]?.content?.parts?.[0]?.text || ''

      // Clean up the response
      refinedCode = this.cleanGeneratedCode(refinedCode)
      
      return refinedCode
    } catch (error) {
      console.error('Error refining with Gemini:', error)
      throw new Error('Failed to refine React app with Gemini AI')
    }
  }

  async generateChatResponse(message: string, context?: string): Promise<string> {
    const systemPrompt = `You are a helpful AI assistant for a React app generator. The user is asking about their generated React app.

CONTEXT: The user has generated a React app and is asking questions or requesting modifications.

USER MESSAGE: ${message}

Respond in a helpful, friendly manner. If they're asking for code changes, explain what you'll do. Keep responses concise and actionable.`

    try {
      const result = await this.genAI.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: [{
          role: 'user',
          parts: [{ text: systemPrompt }]
        }]
      })

      return result.candidates?.[0]?.content?.parts?.[0]?.text || "I'm having trouble processing your request right now. Please try again."
    } catch (error) {
      console.error('Error generating chat response:', error)
      return "I'm having trouble processing your request right now. Please try again."
    }
  }

  private cleanGeneratedCode(code: string): string {
    // Remove markdown code blocks if present
    code = code.replace(/```jsx?\n?/g, '').replace(/```typescript?\n?/g, '').replace(/```\n?/g, '')
    
    // Remove any existing import statements
    code = code.replace(/import.*from.*['\"'];?\n?/g, '')
    
    // Remove existing export statements
    code = code.replace(/export\s+default\s+\w+;?\n?/g, '')
    
    // Fix common TypeScript issues for browser compatibility
    code = code.replace(/: React\.FC\s*=\s*/g, ' = ')
    code = code.replace(/: React\.FC/g, '')
    code = code.replace(/React\.FC<[^>]*>/g, '')
    
    // Clean up TypeScript syntax
    code = code.replace(/:s*string\b/g, '')
    code = code.replace(/:s*number\b/g, '')
    code = code.replace(/:s*boolean\b/g, '')
    code = code.replace(/:s*React\.\w+/g, '')
    
    // Ensure we have a proper function App declaration
    if (!code.includes('function App') && !code.includes('const App')) {
      // Look for other function names and rename them to App
      code = code.replace(/function\s+\w+\s*\(/g, 'function App(')
      code = code.replace(/const\s+\w+\s*=\s*\(/g, 'const App = (')
    }
    
    // Convert arrow function to regular function for better compatibility
    if (code.includes('const App = (')) {
      code = code.replace(/const App = \(/g, 'function App(')
      code = code.replace(/\) => \{/g, ') {')
    }
    
    // Ensure proper function structure
    if (!code.includes('function App') && !code.includes('const App')) {
      // Wrap the code in a function if it's just JSX
      if (code.trim().startsWith('<') && code.trim().endsWith('>')) {
        code = `function App() {\n  return (\n    ${code.trim()}\n  );\n}`
      }
    }

    // Ensure the function has a return statement
    if (code.includes('function App(') && !code.includes('return')) {
      // Find the opening brace and add return statement
      const functionMatch = code.match(/(function App\([^)]*\)\s*\{)([\s\S]*)/)
      if (functionMatch) {
        const [, functionDecl, body] = functionMatch
        const trimmedBody = body.trim()
        if (trimmedBody.startsWith('<')) {
          code = `${functionDecl}\n  return (\n    ${trimmedBody}\n  );\n}`
        }
      }
    }
    
    // Add React import and export for the code editor view
    let finalCode = "import React, { useState, useEffect } from 'react';\n\n"
    finalCode += code.trim()
    finalCode += '\n\nexport default App;'

    return finalCode
  }
}

export const geminiService = new GeminiService()