'use client'

import React, { useState } from 'react'
import { ArrowLeft, Code, Eye, RefreshCw } from 'lucide-react'
import Editor from '@monaco-editor/react'

interface AppPreviewProps {
    code: string
    prompt: string
    onBack: () => void
}

export default function AppPreview({ code, prompt, onBack }: AppPreviewProps) {
    const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview')
    const [isRefreshing, setIsRefreshing] = useState(false)

    const [refreshKey, setRefreshKey] = useState(0)

    const handleRefresh = () => {
        setIsRefreshing(true)
        setRefreshKey(prev => prev + 1)
        setTimeout(() => setIsRefreshing(false), 1000)
    }

    // Create a safe preview by wrapping the code
    const createPreviewHTML = () => {
        // Clean the code to ensure it works in the iframe
        let cleanCode = code

        // Remove markdown code blocks if present
        cleanCode = cleanCode.replace(/```jsx?\n?/g, '').replace(/```typescript?\n?/g, '').replace(/```\n?/g, '')

        // Remove any import statements as they won't work in the browser
        cleanCode = cleanCode.replace(/import.*from.*['"];?\n?/g, '')

        // Remove export statements
        cleanCode = cleanCode.replace(/export\s+default\s+\w+;?\n?/g, '')

        // Remove TypeScript type annotations that might cause issues
        cleanCode = cleanCode.replace(/:\s*React\.\w+/g, '')
        cleanCode = cleanCode.replace(/:\s*string\b/g, '')
        cleanCode = cleanCode.replace(/:\s*number\b/g, '')
        cleanCode = cleanCode.replace(/:\s*boolean\b/g, '')
        cleanCode = cleanCode.replace(/React\.FC<[^>]*>/g, '')
        cleanCode = cleanCode.replace(/: React\.FC\s*=\s*/g, ' = ')

        // Fix common syntax issues
        cleanCode = cleanCode.replace(/javascript/g, 'JavaScript') // Fix case sensitivity

        // Ensure we have a proper App function
        if (!cleanCode.includes('function App') && !cleanCode.includes('const App')) {
            // If no App function found, try to extract JSX and wrap it
            if (cleanCode.trim().startsWith('<') && cleanCode.trim().endsWith('>')) {
                cleanCode = `function App() {\n  return (\n    ${cleanCode.trim()}\n  );\n}`
            } else {
                // Look for other function names and rename them to App
                cleanCode = cleanCode.replace(/function\s+\w+\s*\(/g, 'function App(')
                cleanCode = cleanCode.replace(/const\s+\w+\s*=\s*\(/g, 'const App = (')
            }
        }

        // Convert arrow function to regular function for better compatibility
        if (cleanCode.includes('const App = (')) {
            cleanCode = cleanCode.replace(/const App = \(/g, 'function App(')
            cleanCode = cleanCode.replace(/\) => \{/g, ') {')
        }

        // Ensure the function has a return statement if it's missing
        if (cleanCode.includes('function App(') && !cleanCode.includes('return')) {
            const functionMatch = cleanCode.match(/(function App\([^)]*\)\s*\{)([\s\S]*)/)
            if (functionMatch) {
                const [, functionDecl, body] = functionMatch
                const trimmedBody = body.trim().replace(/}\s*$/, '') // Remove trailing brace
                if (trimmedBody.startsWith('<')) {
                    cleanCode = `${functionDecl}\n  return (\n    ${trimmedBody}\n  );\n}`
                }
            }
        }

        return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Generated App Preview</title>
    <script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body { margin: 0; padding: 0; font-family: system-ui, -apple-system, sans-serif; }
        #root { width: 100%; height: 100vh; }
        * { box-sizing: border-box; }
    </style>
</head>
<body>
    <div id="root"></div>
    <script type="text/babel">
        const { useState, useEffect, useCallback, useMemo, useRef } = React;
        
        try {
          ${cleanCode}
          
          if (typeof App === 'function') {
            const root = ReactDOM.createRoot(document.getElementById('root'));
            root.render(React.createElement(App));
          } else {
            throw new Error('App component not found or not a function');
          }
        } catch (error) {
          console.error('Code execution error:', error);
          
          // Fallback component
          function FallbackApp() {
            return React.createElement('div', {
              style: { 
                padding: '20px', 
                color: '#dc2626', 
                fontFamily: 'monospace', 
                background: '#fef2f2',
                border: '1px solid #fecaca',
                borderRadius: '8px',
                margin: '20px'
              }
            }, [
              React.createElement('h3', { key: 'title' }, 'Code Execution Error'),
              React.createElement('p', { key: 'message' }, error.message),
              React.createElement('details', { key: 'details' }, [
                React.createElement('summary', { key: 'summary' }, 'Generated Code'),
                React.createElement('pre', { 
                  key: 'code',
                  style: { 
                    background: '#f9fafb', 
                    padding: '10px', 
                    borderRadius: '4px',
                    overflow: 'auto',
                    fontSize: '12px'
                  }
                }, \`${cleanCode.replace(/`/g, '\\`')}\`)
              ])
            ]);
          }
          
          const root = ReactDOM.createRoot(document.getElementById('root'));
          root.render(React.createElement(FallbackApp));
        }
    </script>
    <script>
        // Global error handling
        window.addEventListener('error', function(e) {
            console.error('Preview Error:', e.error);
            const root = document.getElementById('root');
            if (root && !root.innerHTML.includes('Error:')) {
              root.innerHTML = 
                '<div style="padding: 20px; color: red; font-family: monospace; background: #fee;">' +
                '<h3>Preview Error:</h3>' +
                '<p>' + e.error.message + '</p>' +
                '<p><small>Line: ' + e.lineno + ', Column: ' + e.colno + '</small></p>' +
                '</div>';
            }
        });
        
        window.addEventListener('unhandledrejection', function(e) {
            console.error('Unhandled Promise Rejection:', e.reason);
        });
    </script>
</body>
</html>
    `
    }

    return (
        <div className="h-screen flex flex-col bg-white">
            {/* Header */}
            <div className="border-b border-gray-200 p-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <button
                            onClick={onBack}
                            className="flex items-center text-gray-600 hover:text-gray-900 mr-4"
                        >
                            <ArrowLeft className="w-5 h-5 mr-1" />
                            Back
                        </button>
                        <h1 className="text-xl font-semibold text-gray-900">Generated App</h1>
                    </div>

                    <div className="flex items-center space-x-2">
                        <button
                            onClick={handleRefresh}
                            disabled={isRefreshing}
                            className="flex items-center px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 border border-gray-300 rounded-md hover:bg-gray-50"
                        >
                            <RefreshCw className={`w-4 h-4 mr-1 ${isRefreshing ? 'animate-spin' : ''}`} />
                            Refresh
                        </button>

                        <div className="flex border border-gray-300 rounded-md">
                            <button
                                onClick={() => setActiveTab('preview')}
                                className={`flex items-center px-3 py-1.5 text-sm ${activeTab === 'preview'
                                    ? 'bg-primary text-white'
                                    : 'text-gray-600 hover:text-gray-900'
                                    }`}
                            >
                                <Eye className="w-4 h-4 mr-1" />
                                Preview
                            </button>
                            <button
                                onClick={() => setActiveTab('code')}
                                className={`flex items-center px-3 py-1.5 text-sm ${activeTab === 'code'
                                    ? 'bg-primary text-white'
                                    : 'text-gray-600 hover:text-gray-900'
                                    }`}
                            >
                                <Code className="w-4 h-4 mr-1" />
                                Code
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mt-2">
                    <p className="text-sm text-gray-600">
                        <span className="font-medium">Prompt:</span> {prompt}
                    </p>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-hidden">
                {activeTab === 'preview' ? (
                    <div className="h-full">
                        <iframe
                            key={`${code.length}-${refreshKey}`} // Force re-render when code changes
                            srcDoc={createPreviewHTML()}
                            className="w-full h-full border-0"
                            sandbox="allow-scripts allow-same-origin"
                            title="App Preview"
                        />
                    </div>
                ) : (
                    <div className="h-full">
                        <Editor
                            height="100%"
                            defaultLanguage="javascript"
                            value={code}
                            theme="vs-light"
                            options={{
                                readOnly: true,
                                minimap: { enabled: false },
                                scrollBeyondLastLine: false,
                                fontSize: 14,
                                lineNumbers: 'on',
                                wordWrap: 'on',
                            }}
                        />
                    </div>
                )}
            </div>
        </div>
    )
}