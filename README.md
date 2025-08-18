# Todo App Demo

A modern, responsive todo application built with React 18, TypeScript, and Tailwind CSS.

## Features

- ✅ Add, edit, and delete todos
- ✅ Mark todos as complete/incomplete
- ✅ Filter todos (All, Active, Completed)
- ✅ Clear completed todos
- ✅ Responsive design with Tailwind CSS
- ✅ TypeScript for type safety
- ✅ Modern React hooks and patterns

## Tech Stack

- **React 18** - UI library with latest features
- **TypeScript** - Type safety and better developer experience
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **ESLint** - Code linting
- **Prettier** - Code formatting

## Project Structure

```
todo-app-demo/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── TodoForm.tsx
│   │   ├── TodoItem.tsx
│   │   ├── TodoList.tsx
│   │   └── TodoFilter.tsx
│   ├── hooks/
│   │   └── useTodos.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── .eslintrc.cjs
├── .prettierrc
└── .gitignore
```

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone or navigate to the project directory:
   ```bash
   cd todo-app-demo
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors automatically
- `npm run format` - Format code with Prettier

## Usage

1. **Add a todo**: Type in the input field and click "Add Todo" or press Enter
2. **Mark as complete**: Click the checkbox next to any todo
3. **Edit a todo**: Click the "Edit" button, modify the text, and save
4. **Delete a todo**: Click the "Delete" button
5. **Filter todos**: Use the "All", "Active", or "Completed" buttons
6. **Clear completed**: Click "Clear completed" to remove all finished todos

## Development

### Code Style

This project uses ESLint and Prettier for consistent code formatting. Run the following commands:

```bash
# Check for linting errors
npm run lint

# Fix linting errors automatically
npm run lint:fix

# Format code
npm run format
```

### TypeScript

The project is fully typed with TypeScript. Key type definitions are located in `src/types/index.ts`.

### Components

- **TodoForm**: Handles adding new todos
- **TodoItem**: Individual todo item with edit/delete functionality
- **TodoList**: Renders filtered list of todos
- **TodoFilter**: Filter controls and todo statistics

### Custom Hooks

- **useTodos**: Manages todo state and operations (add, edit, delete, toggle)

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

## License

MIT License - feel free to use this project for learning or as a starting point for your own applications.
