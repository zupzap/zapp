# Contributing to React App Generator

Thank you for your interest in contributing to the React App Generator! This document provides guidelines and information for contributors.

## Development Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Google Gemini API key
- Daytona.io account (optional)

### Local Development
```bash
# Clone the repository
git clone <your-repo-url>
cd react-app-generator

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Configure your API keys in .env.local
# GEMINI_API_KEY=your_gemini_api_key
# DAYTONA_API_KEY=your_daytona_api_key

# Start development server
npm run dev
```

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── generate/      # Main AI generation endpoint
│   │   ├── chat/          # Chat refinement endpoint
│   │   ├── workspace/     # Daytona workspace management
│   │   ├── deploy/        # App deployment
│   │   └── test-daytona/  # Daytona API testing
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # App layout
│   └── page.tsx           # Main application page
├── components/            # React components
│   ├── AppPreview.tsx     # Live preview with code editor
│   ├── ChatInterface.tsx  # Chat interface for refinements
│   ├── GenerationView.tsx # Loading state during generation
│   └── PromptInput.tsx    # Initial prompt input form
├── lib/                   # Core services
│   ├── gemini.ts          # Google Gemini AI service
│   └── daytona.ts         # Daytona.io integration
└── ...                    # Config files
```

## How to Contribute

### Reporting Issues
- Use the GitHub issue tracker
- Provide clear description and steps to reproduce
- Include relevant environment information

### Pull Requests
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make your changes
4. Add tests if applicable
5. Ensure the build passes: `npm run build`
6. Commit with clear messages
7. Push to your fork and submit a pull request

### Code Style
- Use TypeScript for all new code
- Follow the existing code style
- Use Tailwind CSS for styling
- Keep components focused and reusable
- Add proper error handling

### Areas for Contribution
- **AI Prompts**: Improve generation quality
- **UI/UX**: Enhance user interface and experience
- **Code Generation**: Support for more frameworks
- **Testing**: Add comprehensive test coverage
- **Documentation**: Improve docs and examples
- **Performance**: Optimize generation and preview speed

## API Integration Guidelines

### Adding New AI Providers
1. Create a service class in `lib/`
2. Implement the same interface as `GeminiService`
3. Add configuration options
4. Update the generation endpoint to support provider selection

### Adding New Deployment Targets
1. Extend the `DaytonaService` or create a new service
2. Implement workspace management methods
3. Add deployment endpoint support
4. Update the UI to show deployment options

## Testing

```bash
# Run tests (when available)
npm test

# Run type checking
npx tsc --noEmit

# Run linting
npm run lint
```

## Code of Conduct

- Be respectful and inclusive
- Focus on constructive feedback
- Help others learn and grow
- Keep discussions relevant to the project

## Questions?

Feel free to open an issue for questions or join our community discussions.

Thank you for contributing! 🚀
