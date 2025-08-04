# React App Generator

An AI-powered React app generator similar to Lovable, built with Next.js and integrated with Daytona.io for seamless development environments.

## Features

- **Prompt-based Generation**: Describe your app idea and watch it come to life
- **Real-time Preview**: See your generated app running immediately
- **Interactive Chat**: Refine and modify your app through conversation
- **Code Editor**: View and understand the generated code
- **Daytona Integration**: Leverages Daytona.io for development environments
- **Gemini AI**: Powered by Google's Gemini 2.0 Flash model for intelligent code generation

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **AI Model**: Google Gemini 2.0 Flash
- **Styling**: Tailwind CSS
- **Code Editor**: Monaco Editor
- **Icons**: Lucide React
- **Development Environment**: Daytona.io

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Daytona.io account (optional for full features)

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd react-app-generator
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables:
\`\`\`bash
cp .env.example .env.local
\`\`\`

4. Configure your environment variables in \`.env.local\`:
   - \`DAYTONA_API_KEY\`: Your Daytona.io API key (already configured)
   - \`NEXT_PUBLIC_DAYTONA_API_URL\`: Daytona API endpoint (https://app.daytona.io/api)
   - \`GEMINI_API_KEY\`: Google Gemini API key (required for AI generation)

5. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Basic Workflow

1. **Enter Prompt**: Describe the React app you want to create
2. **Watch Generation**: See the AI generate your app in real-time
3. **Preview App**: Interact with your generated app immediately
4. **Chat to Refine**: Use the chat interface to modify and improve your app

### Example Prompts

- "Create a todo app with add, delete, and mark complete functionality"
- "Build a weather dashboard with current conditions and forecast"
- "Make a simple calculator with basic arithmetic operations"
- "Create a photo gallery with grid layout and lightbox view"

## Project Structure

\`\`\`
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── generate/      # App generation endpoint
│   │   ├── workspace/     # Workspace management
│   │   └── deploy/        # Deployment endpoint
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx          # Main page component
├── components/            # React components
│   ├── PromptInput.tsx   # Prompt input interface
│   ├── GenerationView.tsx # Generation progress view
│   ├── AppPreview.tsx    # App preview with code editor
│   └── ChatInterface.tsx # Chat for app refinement
├── lib/                  # Utility libraries
│   └── daytona.ts       # Daytona.io integration service
└── public/              # Static assets
\`\`\`

## API Endpoints

### POST /api/generate
Generate a React app from a prompt.

**Request:**
\`\`\`json
{
  "prompt": "Create a todo app",
  "framework": "react",
  "styling": "tailwind"
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "code": "// Generated React code...",
  "message": "App generated successfully"
}
\`\`\`

### POST /api/workspace
Create a new Daytona workspace.

**Request:**
\`\`\`json
{
  "name": "my-generated-app"
}
\`\`\`

### POST /api/deploy
Deploy the generated app.

**Request:**
\`\`\`json
{
  "workspaceId": "ws-123",
  "code": "// React code to deploy..."
}
\`\`\`

### POST /api/chat
Refine and modify the generated app through chat.

**Request:**
\`\`\`json
{
  "message": "Add a dark mode toggle",
  "currentCode": "// Current React code...",
  "action": "refine"
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "response": "I've added a dark mode toggle to your app...",
  "updatedCode": "// Modified React code..."
}
\`\`\`

## Daytona.io Integration

This app integrates with Daytona.io to provide:

- **Instant Development Environments**: Each generated app gets its own isolated environment
- **Real-time Collaboration**: Share and collaborate on generated apps
- **Scalable Infrastructure**: Automatic scaling based on usage
- **Version Control**: Built-in Git integration for generated projects

### Setting up Daytona

1. Sign up at [daytona.io](https://daytona.io)
2. Get your API key from the dashboard
3. Add it to your \`.env.local\` file
4. The app will automatically create workspaces for generated projects

## Development

### Running Tests
\`\`\`bash
npm test
\`\`\`

### Building for Production
\`\`\`bash
npm run build
npm start
\`\`\`

### Linting
\`\`\`bash
npm run lint
\`\`\`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For support and questions:
- Create an issue on GitHub
- Check the Daytona.io documentation
- Join our community Discord

---

Built with ❤️ using Next.js and Daytona.io