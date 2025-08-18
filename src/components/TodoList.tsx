import React, { useState, useMemo } from 'react';
import { Todo, TodoFilter, Priority, SearchFilters } from '../types/todo';
import TodoItem from './TodoItem';
import EmptyState from './EmptyState';

interface TodoListProps {
  todos: Todo[];
  filter: TodoFilter;
  onToggle: (id: string) => void;
  onEdit: (id: string, updates: Partial<Todo>) => void;
  onDelete: (id: string) => void;
  onReorder: (draggedId: string, targetId: string) => void;
  isLoading?: boolean;
}

const TodoList: React.FC<TodoListProps> = ({
  todos,
  filter,
  onToggle,
  onEdit,
  onDelete,
  onReorder,
}) => {
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({
    text: '',
    category: '',
    priority: '',
  });
  const [draggedItem, setDraggedItem] = useState<string | null>(null);

  // Get all unique categories from todos
  const availableCategories = useMemo(() => {
    const categories = new Set<string>();
    todos.forEach(todo => {
      todo.categories.forEach(category => categories.add(category));
    });
    return Array.from(categories).sort();
  }, [todos]);

  // Filter todos based on completion status and search filters
  const filteredTodos = useMemo(() => {
    let filtered = todos;

    // Apply completion filter
    switch (filter) {
      case 'active':
        filtered = filtered.filter(todo => !todo.completed);
        break;
      case 'completed':
        filtered = filtered.filter(todo => todo.completed);
        break;
      default:
        // 'all' - no filtering needed
        break;
    }

    // Apply search filters
    if (searchFilters.text) {
      const searchText = searchFilters.text.toLowerCase();
      filtered = filtered.filter(todo =>
        todo.text.toLowerCase().includes(searchText)
      );
    }

    if (searchFilters.category) {
      filtered = filtered.filter(todo =>
        todo.categories.includes(searchFilters.category)
      );
    }

    if (searchFilters.priority) {
      filtered = filtered.filter(todo =>
        todo.priority === searchFilters.priority
      );
    }

    // Sort by order, then by creation date
    return filtered.sort((a, b) => {
      if (a.order !== b.order) {
        return a.order - b.order;
      }
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    });
  }, [todos, filter, searchFilters]);

  const handleDragStart = (e: React.DragEvent, todoId: string) => {
    setDraggedItem(todoId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    if (draggedItem && draggedItem !== targetId) {
      onReorder(draggedItem, targetId);
    }
    setDraggedItem(null);
  };

  const clearSearchFilters = () => {
    setSearchFilters({
      text: '',
      category: '',
      priority: '',
    });
  };

  const hasActiveFilters = searchFilters.text || searchFilters.category || searchFilters.priority;

  // Statistics
  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter(todo => todo.completed).length;
    const active = total - completed;
    const overdue = todos.filter(todo => 
      todo.dueDate && 
      new Date(todo.dueDate) < new Date() && 
      !todo.completed
    ).length;

    return { total, completed, active, overdue };
  }, [todos]);

const TodoList: React.FC<TodoListProps> = ({
  todos,
  filter,
  onToggle,
  onEdit,
  onDelete,
  onReorder,
  isLoading = false,
}) => {
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({
    text: '',
    category: '',
    priority: '',
  });
  const [draggedItem, setDraggedItem] = useState<string | null>(null);

  // Get all unique categories from todos
  const availableCategories = useMemo(() => {
    const categories = new Set<string>();
    todos.forEach(todo => {
      todo.categories.forEach(category => categories.add(category));
    });
    return Array.from(categories).sort();
  }, [todos]);

  // Filter todos based on completion status and search filters
  const filteredTodos = useMemo(() => {
    let filtered = todos;

    // Apply completion filter
    switch (filter) {
      case 'active':
        filtered = filtered.filter(todo => !todo.completed);
        break;
      case 'completed':
        filtered = filtered.filter(todo => todo.completed);
        break;
      default:
        // 'all' - no filtering needed
        break;
    }

    // Apply search filters
    if (searchFilters.text) {
      const searchText = searchFilters.text.toLowerCase();
      filtered = filtered.filter(todo =>
        todo.text.toLowerCase().includes(searchText)
      );
    }

    if (searchFilters.category) {
      filtered = filtered.filter(todo =>
        todo.categories.includes(searchFilters.category)
      );
    }

    if (searchFilters.priority) {
      filtered = filtered.filter(todo =>
        todo.priority === searchFilters.priority
      );
    }

    // Sort by order, then by creation date
    return filtered.sort((a, b) => {
      if (a.order !== b.order) {
        return a.order - b.order;
      }
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    });
  }, [todos, filter, searchFilters]);

  const handleDragStart = (e: React.DragEvent, todoId: string) => {
    setDraggedItem(todoId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    if (draggedItem && draggedItem !== targetId) {
      onReorder(draggedItem, targetId);
    }
    setDraggedItem(null);
  };

  const clearSearchFilters = () => {
    setSearchFilters({
      text: '',
      category: '',
      priority: '',
    });
  };

  const hasActiveFilters = searchFilters.text || searchFilters.category || searchFilters.priority;

  // Statistics
  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter(todo => todo.completed).length;
    const active = total - completed;
    const overdue = todos.filter(todo => 
      todo.dueDate && 
      new Date(todo.dueDate) < new Date() && 
      !todo.completed
    ).length;

    return { total, completed, active, overdue };
  }, [todos]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 dark:border-blue-400"></div>
        <span className="ml-3 text-gray-600 dark:text-gray-400">Loading todos...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Search and Filter Controls */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 transition-colors duration-200">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Search & Filter</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Text Search */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Search Text
              </label>
              <input
                type="text"
                value={searchFilters.text}
                onChange={(e) => setSearchFilters(prev => ({ ...prev, text: e.target.value }))}
                placeholder="Search todos..."
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent transition-colors duration-200"
              />
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Category
              </label>
              <select
                value={searchFilters.category}
                onChange={(e) => setSearchFilters(prev => ({ ...prev, category: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent transition-colors duration-200"
              >
                <option value="">All Categories</option>
                {availableCategories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Priority Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Priority
              </label>
              <select
                value={searchFilters.priority}
                onChange={(e) => setSearchFilters(prev => ({ ...prev, priority: e.target.value as Priority | '' }))}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent transition-colors duration-200"
              >
                <option value="">All Priorities</option>
                <option value="high">High Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="low">Low Priority</option>
              </select>
            </div>
          </div>

          {/* Clear Filters Button */}
          {hasActiveFilters && (
            <button
              onClick={clearSearchFilters}
              className="px-4 py-2 bg-gray-600 dark:bg-gray-500 text-white rounded-md hover:bg-gray-700 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-400 transition-colors duration-200"
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Statistics */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 transition-colors duration-200">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="transform hover:scale-105 transition-transform duration-200">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.total}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total</div>
          </div>
          <div className="transform hover:scale-105 transition-transform duration-200">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.completed}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Completed</div>
          </div>
          <div className="transform hover:scale-105 transition-transform duration-200">
            <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{stats.active}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Active</div>
          </div>
          <div className="transform hover:scale-105 transition-transform duration-200">
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">{stats.overdue}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Overdue</div>
          </div>
        </div>
      </div>

      {/* Todo Items */}
      <div className="space-y-3">
        {filteredTodos.length === 0 ? (
          <EmptyState 
            filter={filter}
            hasSearchFilters={hasActiveFilters}
            onClearFilters={clearSearchFilters}
          />
        ) : (
          <>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {filter === 'all' ? 'All Todos' : 
                 filter === 'active' ? 'Active Todos' : 'Completed Todos'}
                <span className="ml-2 text-sm font-normal text-gray-500 dark:text-gray-400">
                  ({filteredTodos.length})
                </span>
              </h3>
              
              {hasActiveFilters && (
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  Filtered from {todos.length} total todos
                </div>
              )}
            </div>

            <div className="space-y-3">
              {filteredTodos.map((todo, index) => (
                <div
                  key={todo.id}
                  className="animate-fadeIn"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <TodoItem
                    todo={todo}
                    onToggle={onToggle}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onDragStart={handleDragStart}
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    availableCategories={availableCategories}
                  />
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Drag and Drop Instructions */}
      {filteredTodos.length > 1 && (
        <div className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4 animate-pulse">
          💡 Tip: Drag and drop todos to reorder them
        </div>
      )}
    </div>
  );
};

export default TodoList;
