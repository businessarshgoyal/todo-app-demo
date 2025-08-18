import { Todo, Priority } from '../types/todo';

/**
 * Format a date for display in the UI
 */
export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
};

/**
 * Format a date for input fields (YYYY-MM-DD)
 */
export const formatDateForInput = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

/**
 * Check if a todo is overdue
 */
export const isOverdue = (todo: Todo): boolean => {
  if (!todo.dueDate || todo.completed) return false;
  return new Date(todo.dueDate) < new Date();
};

/**
 * Check if a todo is due soon (within 24 hours)
 */
export const isDueSoon = (todo: Todo): boolean => {
  if (!todo.dueDate || todo.completed) return false;
  const now = new Date();
  const dueDate = new Date(todo.dueDate);
  const timeDiff = dueDate.getTime() - now.getTime();
  const hoursDiff = timeDiff / (1000 * 60 * 60);
  return hoursDiff > 0 && hoursDiff <= 24;
};

/**
 * Get priority weight for sorting (higher number = higher priority)
 */
export const getPriorityWeight = (priority: Priority): number => {
  switch (priority) {
    case 'high':
      return 3;
    case 'medium':
      return 2;
    case 'low':
      return 1;
    default:
      return 0;
  }
};

/**
 * Sort todos by priority (high to low)
 */
export const sortByPriority = (todos: Todo[]): Todo[] => {
  return [...todos].sort((a, b) => getPriorityWeight(b.priority) - getPriorityWeight(a.priority));
};

/**
 * Sort todos by due date (earliest first)
 */
export const sortByDueDate = (todos: Todo[]): Todo[] => {
  return [...todos].sort((a, b) => {
    if (!a.dueDate && !b.dueDate) return 0;
    if (!a.dueDate) return 1;
    if (!b.dueDate) return -1;
    return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
  });
};

/**
 * Filter todos by completion status
 */
export const filterByStatus = (todos: Todo[], showCompleted: boolean): Todo[] => {
  return todos.filter(todo => todo.completed === showCompleted);
};

/**
 * Filter todos by category
 */
export const filterByCategory = (todos: Todo[], category: string): Todo[] => {
  if (!category) return todos;
  return todos.filter(todo => todo.categories.includes(category));
};

/**
 * Search todos by text
 */
export const searchTodos = (todos: Todo[], searchText: string): Todo[] => {
  if (!searchText.trim()) return todos;
  const lowercaseSearch = searchText.toLowerCase();
  return todos.filter(todo => 
    todo.text.toLowerCase().includes(lowercaseSearch) ||
    todo.categories.some(category => category.toLowerCase().includes(lowercaseSearch))
  );
};

/**
 * Get all unique categories from todos
 */
export const getUniqueCategories = (todos: Todo[]): string[] => {
  const categories = new Set<string>();
  todos.forEach(todo => {
    todo.categories.forEach(category => categories.add(category));
  });
  return Array.from(categories).sort();
};

/**
 * Generate a consistent color for a category
 */
export const getCategoryColor = (category: string): string => {
  let hash = 0;
  for (let i = 0; i < category.length; i++) {
    hash = category.charCodeAt(i) + ((hash << 5) - hash);
  }
  const colors = [
    'bg-blue-100 text-blue-800',
    'bg-purple-100 text-purple-800',
    'bg-pink-100 text-pink-800',
    'bg-indigo-100 text-indigo-800',
    'bg-teal-100 text-teal-800',
    'bg-orange-100 text-orange-800',
  ];
  return colors[Math.abs(hash) % colors.length];
};

/**
 * Calculate todo statistics
 */
export const calculateStats = (todos: Todo[]) => {
  const total = todos.length;
  const completed = todos.filter(todo => todo.completed).length;
  const active = total - completed;
  const overdue = todos.filter(todo => isOverdue(todo)).length;
  const dueSoon = todos.filter(todo => isDueSoon(todo)).length;

  return {
    total,
    completed,
    active,
    overdue,
    dueSoon,
    completionRate: total > 0 ? Math.round((completed / total) * 100) : 0,
  };
};
