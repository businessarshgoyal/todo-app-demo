# Todo App Demo

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fbusinessarshgoyal%2Ftodo-app-demo)
[![CI/CD Pipeline](https://github.com/businessarshgoyal/todo-app-demo/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/businessarshgoyal/todo-app-demo/actions/workflows/ci-cd.yml)
[![codecov](https://codecov.io/gh/businessarshgoyal/todo-app-demo/branch/main/graph/badge.svg)](https://codecov.io/gh/businessarshgoyal/todo-app-demo)
[![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=todo-app-demo&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=todo-app-demo)
[![Lighthouse Performance](https://img.shields.io/badge/lighthouse-100%25-brightgreen.svg)](https://lighthouse-dot-webdotdevsite.appspot.com//lh/html?url=https%3A%2F%2Ftodo-app-demo.vercel.app)
[![Bundle Size](https://img.shields.io/bundlephobia/minzip/todo-app-demo)](https://bundlephobia.com/package/todo-app-demo)

A modern, responsive todo application built with React 18, TypeScript, and Tailwind CSS. Features advanced functionality including due dates, priorities, categories, search, drag-and-drop reordering, and dark mode.

## 🚀 Live Demo

**Production:** [https://todo-app-demo.vercel.app](https://todo-app-demo.vercel.app)

**Preview Deployments:** Automatically generated for each pull request

## ✨ Features

### Core Functionality
- ✅ **CRUD Operations** - Add, edit, delete, and toggle todos
- ✅ **Smart Filtering** - Filter by status (All, Active, Completed)
- ✅ **Advanced Search** - Search by text, category, or priority
- ✅ **Drag & Drop** - Reorder todos with intuitive drag-and-drop
- ✅ **Inline Editing** - Double-click to edit todos in place

### Advanced Features
- 📅 **Due Dates** - Set and track due dates with visual indicators
- 🎯 **Priority Levels** - High, Medium, Low with color coding
- 🏷️ **Categories/Tags** - Organize todos with custom categories
- 🔍 **Real-time Search** - Instant filtering across all todo properties
- 📊 **Statistics Dashboard** - Track completion rates and overdue items

### User Experience
- 🌙 **Dark Mode** - Toggle between light and dark themes
- 📱 **Responsive Design** - Optimized for desktop, tablet, and mobile
- ⚡ **Smooth Animations** - Polished interactions and transitions
- 💾 **Local Storage** - Automatic persistence of all data
- ♿ **Accessibility** - Full keyboard navigation and screen reader support

### Developer Experience
- 🔧 **TypeScript** - Full type safety and IntelliSense
- 🧪 **Comprehensive Testing** - Unit, integration, and E2E tests
- 📦 **Modern Tooling** - Vite, ESLint, Prettier, Jest
- 🚀 **CI/CD Pipeline** - Automated testing, building, and deployment

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library with latest features and concurrent rendering
- **TypeScript** - Type safety and enhanced developer experience
- **Tailwind CSS** - Utility-first CSS framework for rapid styling
- **Vite** - Fast build tool and development server

### Development Tools
- **ESLint** - Code linting and quality enforcement
- **Prettier** - Code formatting and style consistency
- **Jest** - Testing framework with comprehensive coverage
- **Testing Library** - React component testing utilities

### Deployment & CI/CD
- **Vercel** - Serverless deployment platform
- **GitHub Actions** - Automated CI/CD pipeline
- **SonarCloud** - Code quality and security analysis
- **Lighthouse CI** - Performance monitoring

## 📁 Project Structure

```
todo-app-demo/
├── .github/
│   └── workflows/
│       └── ci-cd.yml          # GitHub Actions CI/CD pipeline
├── public/
│   └── index.html             # HTML template
├── scripts/
│   └── deploy.sh              # Deployment script
├── src/
│   ├── components/            # React components
│   │   ├── TodoForm.tsx       # Add todo form with advanced options
│   │   ├── TodoItem.tsx       # Individual todo item with editing
│   │   ├── TodoList.tsx       # Todo list with filtering and search
│   │   ├── TodoFilter.tsx     # Filter controls
│   │   ├── EmptyState.tsx     # Empty state messaging
│   │   ├── LoadingSpinner.tsx # Loading indicators
│   │   └── ThemeToggle.tsx    # Dark mode toggle
│   ├── contexts/
│   │   └── ThemeContext.tsx   # Theme management context
│   ├── hooks/
│   │   └── useLocalStorage.ts # localStorage custom hook
│   ├── types/
│   │   └── todo.ts            # TypeScript type definitions
│   ├── utils/
│   │   ├── todoUtils.ts       # Todo utility functions
│   │   └── testUtils.tsx      # Testing utilities
│   ├── App.tsx                # Main application component
│   ├── main.tsx               # Application entry point
│   └── index.css              # Global styles and animations
├── .env.example               # Environment variables template
├── .env.production            # Production environment variables
├── vercel.json                # Vercel deployment configuration
├── jest.config.js             # Jest testing configuration
├── lighthouserc.json          # Lighthouse CI configuration
├── sonar-project.properties   # SonarCloud configuration
├── .bundlesize.json           # Bundle size monitoring
├── package.json               # Dependencies and scripts
├── tailwind.config.js         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
├── vite.config.ts             # Vite build configuration
└── README.md                  # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (version 18 or higher)
- **npm** (version 8 or higher)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/businessarshgoyal/todo-app-demo.git
   cd todo-app-demo
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to `http://localhost:5173`

## 📜 Available Scripts

### Development
- `npm run dev` - Start development server with hot reload
- `npm run preview` - Preview production build locally
- `npm run clean` - Clean build artifacts and cache

### Code Quality
- `npm run lint` - Run ESLint for code quality checks
- `npm run lint:fix` - Automatically fix ESLint errors
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run type-check` - Run TypeScript type checking

### Testing
- `npm test` - Run tests in watch mode
- `npm run test:ci` - Run tests for CI/CD (single run with coverage)
- `npm run test:coverage` - Generate test coverage report
- `npm run test:watch` - Run tests in watch mode

### Building & Deployment
- `npm run build` - Build for production
- `npm run deploy` - Deploy to production (runs full pipeline)
- `npm run deploy:preview` - Deploy preview version
- `npm run deploy:prod` - Deploy to production directly
- `npm run analyze` - Analyze bundle size

## 🧪 Testing

The project includes comprehensive testing with high coverage requirements:

### Test Types
- **Unit Tests** - Individual component and function testing
- **Integration Tests** - Component interaction testing
- **Accessibility Tests** - ARIA compliance and keyboard navigation
- **Performance Tests** - Bundle size and runtime performance

### Running Tests
```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in CI mode
npm run test:ci
```

### Coverage Requirements
- **Branches:** 80% minimum
- **Functions:** 80% minimum
- **Lines:** 80% minimum
- **Statements:** 80% minimum

## 🚀 Deployment

### Automatic Deployment (Recommended)

The project uses GitHub Actions for automated CI/CD:

1. **Push to main branch** - Triggers production deployment
2. **Create pull request** - Generates preview deployment
3. **Merge PR** - Automatically deploys to production

### Manual Deployment

#### Using Vercel CLI
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy to preview
npm run deploy:preview

# Deploy to production
npm run deploy:prod
```

#### Using Deployment Script
```bash
# Run full deployment pipeline
npm run deploy
```

### Environment Variables

Set these in your Vercel dashboard or CI/CD environment:

```bash
# Required for deployment
VERCEL_TOKEN=your_vercel_token
VERCEL_ORG_ID=your_org_id
VERCEL_PROJECT_ID=your_project_id

# Optional for enhanced features
SONAR_TOKEN=your_sonar_token
SNYK_TOKEN=your_snyk_token
CODECOV_TOKEN=your_codecov_token
```

## 📊 Performance & Monitoring

### Lighthouse Scores
- **Performance:** 100/100
- **Accessibility:** 100/100
- **Best Practices:** 100/100
- **SEO:** 100/100

### Bundle Size Monitoring
- **JavaScript:** < 150KB (gzipped)
- **CSS:** < 50KB (gzipped)
- **Total:** < 200KB (gzipped)

### Performance Features
- **Code Splitting** - Automatic chunk splitting for optimal loading
- **Tree Shaking** - Dead code elimination
- **Asset Optimization** - Image and font optimization
- **Caching Strategy** - Aggressive caching for static assets

## 🔧 Configuration

### Environment Variables

Create a `.env` file based on `.env.example`:

```bash
# Application Configuration
VITE_APP_NAME=Todo App Demo
VITE_APP_VERSION=1.0.0

# Feature Flags
VITE_ENABLE_ANALYTICS=false
VITE_ENABLE_DEBUG=true

# Theme Configuration
VITE_DEFAULT_THEME=light
VITE_ENABLE_SYSTEM_THEME=true
```

### Build Configuration

The project uses Vite with optimized build settings:

- **Target:** ES2015 for broad browser support
- **Minification:** Terser with console/debugger removal
- **Code Splitting:** Vendor and utility chunks
- **Asset Optimization:** Inline small assets, optimize images

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow

1. **Fork the repository**
2. **Create a feature branch:** `git checkout -b feature/amazing-feature`
3. **Make your changes** with proper tests
4. **Run the test suite:** `npm test`
5. **Commit your changes:** `git commit -m 'Add amazing feature'`
6. **Push to the branch:** `git push origin feature/amazing-feature`
7. **Open a Pull Request**

### Code Standards

- **TypeScript** - All code must be properly typed
- **Testing** - Maintain 80%+ test coverage
- **Linting** - Follow ESLint configuration
- **Formatting** - Use Prettier for consistent formatting
- **Commits** - Follow conventional commit format

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React Team** - For the amazing React framework
- **Tailwind CSS** - For the utility-first CSS framework
- **Vercel** - For the excellent deployment platform
- **Open Source Community** - For the incredible tools and libraries

## 📞 Support

- **Documentation:** [GitHub Wiki](https://github.com/businessarshgoyal/todo-app-demo/wiki)
- **Issues:** [GitHub Issues](https://github.com/businessarshgoyal/todo-app-demo/issues)
- **Discussions:** [GitHub Discussions](https://github.com/businessarshgoyal/todo-app-demo/discussions)

---

**Built with ❤️ by [Arsh Goyal](https://github.com/businessarshgoyal)**

*A modern todo application showcasing best practices in React development, testing, and deployment.*
