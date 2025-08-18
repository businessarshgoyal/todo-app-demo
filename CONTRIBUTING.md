# Contributing to Todo App Demo

Thank you for your interest in contributing to the Todo App! 🎉 We welcome contributions from developers of all skill levels and backgrounds.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [How to Contribute](#how-to-contribute)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Testing Guidelines](#testing-guidelines)
- [Documentation](#documentation)
- [Community](#community)

## 🤝 Code of Conduct

This project and everyone participating in it is governed by our [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code. Please report unacceptable behavior to [conduct@arshgoyal.dev](mailto:conduct@arshgoyal.dev).

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 18 or higher)
- **npm** (version 8 or higher)
- **Git** (latest version)
- A code editor (we recommend [VS Code](https://code.visualstudio.com/))

### Recommended VS Code Extensions

- ESLint
- Prettier
- TypeScript and JavaScript Language Features
- Tailwind CSS IntelliSense
- Jest Runner
- GitLens

## 💻 Development Setup

1. **Fork the repository**
   ```bash
   # Click the "Fork" button on GitHub, then clone your fork
   git clone https://github.com/YOUR_USERNAME/todo-app-demo.git
   cd todo-app-demo
   ```

2. **Add the upstream remote**
   ```bash
   git remote add upstream https://github.com/businessarshgoyal/todo-app-demo.git
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your local configuration
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Run tests to ensure everything works**
   ```bash
   npm test
   ```

## 🛠️ How to Contribute

### Types of Contributions

We welcome various types of contributions:

- 🐛 **Bug fixes**
- ✨ **New features**
- 📚 **Documentation improvements**
- 🧪 **Test additions**
- 🎨 **UI/UX improvements**
- ♿ **Accessibility enhancements**
- ⚡ **Performance optimizations**
- 🔧 **Build/tooling improvements**

### Before You Start

1. **Check existing issues** to see if your idea is already being discussed
2. **Create an issue** to discuss your proposed changes (for significant features)
3. **Get feedback** from maintainers before starting work
4. **Assign yourself** to the issue you're working on

### Finding Issues to Work On

Look for issues labeled:
- `good first issue` - Perfect for newcomers
- `help wanted` - We'd love community help on these
- `bug` - Bug fixes are always welcome
- `enhancement` - New features and improvements

## 🔄 Pull Request Process

### 1. Create a Feature Branch

```bash
# Sync with upstream
git fetch upstream
git checkout main
git merge upstream/main

# Create your feature branch
git checkout -b feature/your-feature-name
# or
git checkout -b fix/bug-description
```

### 2. Make Your Changes

- Write clean, readable code
- Follow our coding standards
- Add tests for new functionality
- Update documentation as needed
- Commit your changes with clear messages

### 3. Test Your Changes

```bash
# Run all tests
npm test

# Run linting
npm run lint

# Check formatting
npm run format:check

# Type checking
npm run type-check

# Build the project
npm run build
```

### 4. Commit Guidelines

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```bash
# Format: type(scope): description
git commit -m "feat(todos): add drag and drop reordering"
git commit -m "fix(search): resolve case sensitivity issue"
git commit -m "docs(readme): update installation instructions"
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Build process or auxiliary tool changes

### 5. Push and Create PR

```bash
# Push your branch
git push origin feature/your-feature-name

# Create a pull request on GitHub
# Use our PR template and fill out all sections
```

### 6. PR Review Process

1. **Automated checks** must pass (CI/CD pipeline)
2. **Code review** by maintainers
3. **Address feedback** if requested
4. **Final approval** and merge

## 📏 Coding Standards

### TypeScript

- Use TypeScript for all new code
- Define proper interfaces and types
- Avoid `any` type unless absolutely necessary
- Use strict mode settings

```typescript
// Good
interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
}

// Avoid
const todo: any = { /* ... */ };
```

### React Components

- Use functional components with hooks
- Follow the single responsibility principle
- Use proper prop types and interfaces
- Implement proper error boundaries

```tsx
// Good
interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle }) => {
  // Component implementation
};
```

### Styling

- Use Tailwind CSS utility classes
- Follow mobile-first responsive design
- Ensure accessibility compliance
- Support both light and dark themes

```tsx
// Good
<button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-blue-500 dark:hover:bg-blue-600">
  Click me
</button>
```

### File Organization

```
src/
├── components/          # Reusable UI components
├── contexts/           # React contexts
├── hooks/              # Custom hooks
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
└── __tests__/          # Test files
```

### Naming Conventions

- **Components**: PascalCase (`TodoItem.tsx`)
- **Files**: camelCase (`todoUtils.ts`)
- **Variables/Functions**: camelCase (`handleSubmit`)
- **Constants**: UPPER_SNAKE_CASE (`MAX_TODOS`)
- **CSS Classes**: kebab-case (following Tailwind)

## 🧪 Testing Guidelines

### Test Requirements

- **Unit tests** for all utility functions
- **Component tests** for React components
- **Integration tests** for complex workflows
- **Accessibility tests** for UI components

### Writing Tests

```typescript
// Component test example
import { render, screen, fireEvent } from '@testing-library/react';
import TodoItem from '../TodoItem';

describe('TodoItem', () => {
  it('should toggle completion when checkbox is clicked', () => {
    const mockToggle = jest.fn();
    const todo = { id: '1', text: 'Test', completed: false };
    
    render(<TodoItem todo={todo} onToggle={mockToggle} />);
    
    fireEvent.click(screen.getByRole('checkbox'));
    expect(mockToggle).toHaveBeenCalledWith('1');
  });
});
```

### Test Coverage

- Maintain **80%+ code coverage**
- Focus on critical paths and edge cases
- Test both happy paths and error scenarios
- Include accessibility tests

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage

# Run tests for CI
npm run test:ci
```

## 📚 Documentation

### Code Documentation

- Add JSDoc comments for complex functions
- Document component props and interfaces
- Include usage examples for utilities
- Explain non-obvious business logic

```typescript
/**
 * Calculates the completion rate of todos
 * @param todos - Array of todo items
 * @returns Completion rate as a percentage (0-100)
 */
function calculateCompletionRate(todos: Todo[]): number {
  if (todos.length === 0) return 0;
  const completed = todos.filter(todo => todo.completed).length;
  return Math.round((completed / todos.length) * 100);
}
```

### README Updates

- Update installation instructions if needed
- Document new features and usage
- Add screenshots for UI changes
- Update the feature list

### Changelog

- Follow [Keep a Changelog](https://keepachangelog.com/) format
- Document breaking changes clearly
- Include migration guides when necessary

## 🎯 Performance Guidelines

### Bundle Size

- Keep bundle size under limits (see `.bundlesize.json`)
- Use dynamic imports for large dependencies
- Optimize images and assets
- Remove unused code and dependencies

### Runtime Performance

- Avoid unnecessary re-renders
- Use React.memo for expensive components
- Implement proper key props for lists
- Optimize expensive calculations with useMemo

### Accessibility

- Follow WCAG 2.1 AA guidelines
- Test with screen readers
- Ensure keyboard navigation works
- Maintain proper color contrast ratios

## 🐛 Bug Reports

When reporting bugs, please include:

1. **Clear description** of the issue
2. **Steps to reproduce** the problem
3. **Expected vs actual behavior**
4. **Environment details** (browser, OS, etc.)
5. **Screenshots or videos** if applicable

Use our [bug report template](.github/ISSUE_TEMPLATE/bug_report.yml).

## ✨ Feature Requests

For new features, please:

1. **Check existing issues** first
2. **Describe the problem** you're trying to solve
3. **Propose a solution** with examples
4. **Consider the impact** on existing users
5. **Discuss implementation** approach

Use our [feature request template](.github/ISSUE_TEMPLATE/feature_request.yml).

## 🏷️ Release Process

### Versioning

We follow [Semantic Versioning](https://semver.org/):

- **MAJOR** version for incompatible API changes
- **MINOR** version for backwards-compatible functionality
- **PATCH** version for backwards-compatible bug fixes

### Release Checklist

1. Update version in `package.json`
2. Update `CHANGELOG.md`
3. Create release notes
4. Tag the release
5. Deploy to production

## 🌟 Recognition

We appreciate all contributions! Contributors will be:

- Listed in our `CONTRIBUTORS.md` file
- Mentioned in release notes
- Invited to join our contributors team
- Eligible for special contributor badges

## 📞 Getting Help

### Community Channels

- **GitHub Discussions**: For general questions and discussions
- **Issues**: For bug reports and feature requests
- **Email**: [hello@arshgoyal.dev](mailto:hello@arshgoyal.dev) for direct contact

### Mentorship

New contributors can request mentorship by:

1. Commenting on a `good first issue`
2. Asking questions in discussions
3. Reaching out to maintainers directly

We're here to help you succeed! 🚀

## 📄 License

By contributing to this project, you agree that your contributions will be licensed under the [MIT License](LICENSE).

---

**Thank you for contributing to the Todo App! Your efforts help make this project better for everyone.** 🙏
