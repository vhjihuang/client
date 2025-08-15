# DevNamer AI - Frontend

🧠 **AI-powered naming assistant for frontend developers**

Stop wasting time on naming decisions and focus on building great products. DevNamer AI provides smart, context-aware naming suggestions for your code elements following industry best practices.

## ✨ Features

- **9 Code Element Types**: Components, Hooks, Functions, Variables, Constants, Booleans, Interfaces, APIs, Projects
- **5 Naming Conventions**: camelCase, PascalCase, kebab-case, snake_case, UPPER_SNAKE_CASE
- **7 Tech Stack Support**: React, Vue, Angular, TypeScript, JavaScript, Node.js, Next.js
- **AI-Powered Suggestions**: Context-aware naming with confidence scores and reasoning
- **Modern UI**: Built with React, Tailwind CSS, and shadcn/ui components
- **Real-time Generation**: Fast API integration with fallback support

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Backend API server running on `localhost:3001`

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd devnamer-ai-frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

### Backend API

This frontend requires a backend API server. The API should be running on `http://localhost:3001/api/generate`.

**API Request Format:**
```json
{
  "description": "A component for displaying user avatars",
  "type": "class" | "function" | "variable" | "boolean" | "constant",
  "style": "camelCase" | "PascalCase" | "kebab-case" | "snake_case" | "UPPER_SNAKE_CASE"
}
```

**API Response Format:**
```json
{
  "success": true,
  "data": ["UserAvatar", "ProfileImage", "AvatarComponent"],
  "count": 3,
  "requestId": "req_123",
  "timestamp": "2024-01-01T12:00:00Z"
}
```

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS, shadcn/ui
- **State Management**: React Hooks
- **HTTP Client**: Fetch API
- **Build Tool**: Vite
- **Linting**: ESLint

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # shadcn/ui components
│   ├── Header.jsx      # App header
│   ├── NamingForm.jsx  # Main form component
│   ├── ResultList.jsx  # Results display
│   └── LoadingSpinner.jsx
├── lib/                # Utility functions
├── App.jsx            # Main app component
├── main.jsx           # App entry point
└── index.css          # Global styles
```

## 🎯 Usage

1. **Select Code Element Type**: Choose what you're naming (component, function, variable, etc.)
2. **Choose Naming Convention**: Pick your preferred style (camelCase, PascalCase, etc.)
3. **Select Tech Stack**: Choose your framework/technology
4. **Describe Functionality**: Provide context about what the code element does
5. **Generate Names**: Get AI-powered suggestions with confidence scores

## 🔧 Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Vite](https://vitejs.dev/) and [React](https://reactjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Lucide React](https://lucide.dev/)
