import React, { useState, useEffect } from 'react';
import { Todo, TodoFilter, Priority } from './types/todo';
import { ThemeProvider } from './contexts/ThemeContext';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import ThemeToggle from './components/ThemeToggle';
import LoadingSpinner from './components/LoadingSpinner';
import PerfumeLandingPage from './components/PerfumeLandingPage';

const STORAGE_KEY = 'todos-app-data';

function AppContent() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<TodoFilter>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Load todos from localStorage on mount
  useEffect(() => {
    const loadTodos = async () => {
      try {
        setIsLoading(true);
        // Simulate loading delay for better UX
        await new Promise(resolve => setTimeout(resolve, 500));
        
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          // Convert date strings back to Date objects
          const todosWithDates = parsed.map((todo: any) => ({
            ...todo,
            createdAt: new Date(todo.createdAt),
            dueDate: todo.dueDate ? new Date(todo.dueDate) : undefined,
          }));
          setTodos(todosWithDates);
        }
      } catch (error) {
        console.error('Failed to load todos:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadTodos();
  }, []);

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    if (!isLoading) {
      const saveTodos = async () => {
        try {
          setIsSaving(true);
          // Simulate saving delay
          await new Promise(resolve => setTimeout(resolve, 200));
          localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
        } catch (error) {
          console.error('Failed to save todos:', error);
        } finally {
          setIsSaving(false);
        }
      };

      saveTodos();
    }
  }, [todos, isLoading]);

  const addTodo = (text: string, priority: Priority, dueDate?: Date, categories: string[] = []) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: new Date(),
      dueDate,
      priority,
      categories,
      order: todos.length,
    };
    setTodos(prev => [...prev, newTodo]);
  };

  const toggleTodo = (id: string) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const editTodo = (id: string, updates: Partial<Todo>) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, ...updates } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const reorderTodos = (draggedId: string, targetId: string) => {
    setTodos(prev => {
      const draggedIndex = prev.findIndex(todo => todo.id === draggedId);
      const targetIndex = prev.findIndex(todo => todo.id === targetId);
      
      if (draggedIndex === -1 || targetIndex === -1) return prev;

      const newTodos = [...prev];
      const [draggedTodo] = newTodos.splice(draggedIndex, 1);
      newTodos.splice(targetIndex, 0, draggedTodo);

      // Update order values
      return newTodos.map((todo, index) => ({
        ...todo,
        order: index,
      }));
    });
  };

  const clearCompleted = () => {
    setTodos(prev => prev.filter(todo => !todo.completed));
  };

  // Get all unique categories for the form
  const availableCategories = Array.from(
    new Set(todos.flatMap(todo => todo.categories))
  ).sort();

  // Statistics for the header
  const stats = {
    total: todos.length,
    active: todos.filter(todo => !todo.completed).length,
    completed: todos.filter(todo => todo.completed).length,
    overdue: todos.filter(todo => 
      todo.dueDate && 
      new Date(todo.dueDate) < new Date() && 
      !todo.completed
    ).length,
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <LoadingSpinner size="lg" message="Loading your todos..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10 transition-colors duration-200">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                ✅ Todo App
              </h1>
              
              {/* Quick Stats */}
              <div className="hidden md:flex items-center space-x-4 text-sm">
                <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300 rounded-full">
                  {stats.total} total
                </span>
                <span className="px-2 py-1 bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-300 rounded-full">
                  {stats.completed} done
                </span>
                {stats.overdue > 0 && (
                  <span className="px-2 py-1 bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-300 rounded-full animate-pulse">
                    {stats.overdue} overdue
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* Saving Indicator */}
              {isSaving && (
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                  <LoadingSpinner size="sm" />
                  <span className="ml-2">Saving...</span>
                </div>
              )}

              {/* Theme Toggle */}
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Add Todo Form */}
          <section className="animate-fadeIn">
            <TodoForm onAdd={addTodo} availableCategories={availableCategories} />
          </section>

          {/* Filter Tabs */}
          <section className="animate-fadeIn" style={{ animationDelay: '100ms' }}>
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 transition-colors duration-200">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex space-x-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                  {(['all', 'active', 'completed'] as TodoFilter[]).map((filterOption) => (
                    <button
                      key={filterOption}
                      onClick={() => setFilter(filterOption)}
                      className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                        filter === filterOption
                          ? 'bg-white dark:bg-gray-600 text-blue-600 dark:text-blue-400 shadow-sm'
                          : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-gray-600/50'
                      }`}
                    >
                      {filterOption.charAt(0).toUpperCase() + filterOption.slice(1)}
                      <span className="ml-2 text-xs opacity-75">
                        ({filterOption === 'all' ? stats.total : 
                          filterOption === 'active' ? stats.active : stats.completed})
                      </span>
                    </button>
                  ))}
                </div>

                {/* Clear Completed Button */}
                {stats.completed > 0 && (
                  <button
                    onClick={clearCompleted}
                    className="px-4 py-2 bg-red-600 dark:bg-red-500 text-white rounded-md hover:bg-red-700 dark:hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-red-400 transition-colors duration-200 transform hover:scale-105"
                  >
                    Clear Completed ({stats.completed})
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* Todo List */}
          <section className="animate-fadeIn" style={{ animationDelay: '200ms' }}>
            <TodoList
              todos={todos}
              filter={filter}
              onToggle={toggleTodo}
              onEdit={editTodo}
              onDelete={deleteTodo}
              onReorder={reorderTodos}
              isLoading={false}
            />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 py-8 text-center text-sm text-gray-500 dark:text-gray-400">
        <p>Built with ❤️ using React, TypeScript, and Tailwind CSS</p>
        <p className="mt-2">
          {stats.total > 0 && (
            <>You've completed {stats.completed} out of {stats.total} todos! 
            {stats.completed === stats.total && stats.total > 0 && " 🎉 Great job!"}
            </>
          )}
        </p>
      </footer>
    </div>
  );
}

function App() {
  return <PerfumeLandingPage />;
}

export default App;
