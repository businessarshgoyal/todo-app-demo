import {
  formatDate,
  formatDateForInput,
  isOverdue,
  isDueSoon,
  getPriorityWeight,
  sortByPriority,
  sortByDueDate,
  filterByStatus,
  filterByCategory,
  searchTodos,
  getUniqueCategories,
  getCategoryColor,
  calculateStats,
} from '../todoUtils';
import { createMockTodo } from '../testUtils';
import { Todo } from '../../types/todo';

describe('todoUtils', () => {
  describe('formatDate', () => {
    it('formats date correctly', () => {
      const date = new Date('2023-12-25T10:30:00Z');
      const formatted = formatDate(date);
      expect(formatted).toBe('Dec 25, 2023');
    });

    it('handles different months', () => {
      const date = new Date('2023-01-01T00:00:00Z');
      const formatted = formatDate(date);
      expect(formatted).toBe('Jan 1, 2023');
    });

    it('handles leap year dates', () => {
      const date = new Date('2024-02-29T12:00:00Z');
      const formatted = formatDate(date);
      expect(formatted).toBe('Feb 29, 2024');
    });
  });

  describe('formatDateForInput', () => {
    it('formats date for input field', () => {
      const date = new Date('2023-12-25T10:30:00Z');
      const formatted = formatDateForInput(date);
      expect(formatted).toBe('2023-12-25');
    });

    it('handles single digit months and days', () => {
      const date = new Date('2023-01-05T00:00:00Z');
      const formatted = formatDateForInput(date);
      expect(formatted).toBe('2023-01-05');
    });
  });

  describe('isOverdue', () => {
    it('returns true for overdue incomplete todos', () => {
      const todo = createMockTodo({
        dueDate: new Date('2022-01-01'),
        completed: false,
      });
      expect(isOverdue(todo)).toBe(true);
    });

    it('returns false for completed todos even if past due date', () => {
      const todo = createMockTodo({
        dueDate: new Date('2022-01-01'),
        completed: true,
      });
      expect(isOverdue(todo)).toBe(false);
    });

    it('returns false for todos without due date', () => {
      const todo = createMockTodo({
        dueDate: undefined,
        completed: false,
      });
      expect(isOverdue(todo)).toBe(false);
    });

    it('returns false for future due dates', () => {
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 7);
      
      const todo = createMockTodo({
        dueDate: futureDate,
        completed: false,
      });
      expect(isOverdue(todo)).toBe(false);
    });
  });

  describe('isDueSoon', () => {
    it('returns true for todos due within 24 hours', () => {
      const soonDate = new Date();
      soonDate.setHours(soonDate.getHours() + 12);
      
      const todo = createMockTodo({
        dueDate: soonDate,
        completed: false,
      });
      expect(isDueSoon(todo)).toBe(true);
    });

    it('returns false for todos due in more than 24 hours', () => {
      const laterDate = new Date();
      laterDate.setDate(laterDate.getDate() + 2);
      
      const todo = createMockTodo({
        dueDate: laterDate,
        completed: false,
      });
      expect(isDueSoon(todo)).toBe(false);
    });

    it('returns false for completed todos', () => {
      const soonDate = new Date();
      soonDate.setHours(soonDate.getHours() + 12);
      
      const todo = createMockTodo({
        dueDate: soonDate,
        completed: true,
      });
      expect(isDueSoon(todo)).toBe(false);
    });

    it('returns false for overdue todos', () => {
      const pastDate = new Date();
      pastDate.setDate(pastDate.getDate() - 1);
      
      const todo = createMockTodo({
        dueDate: pastDate,
        completed: false,
      });
      expect(isDueSoon(todo)).toBe(false);
    });
  });

  describe('getPriorityWeight', () => {
    it('returns correct weights for priorities', () => {
      expect(getPriorityWeight('high')).toBe(3);
      expect(getPriorityWeight('medium')).toBe(2);
      expect(getPriorityWeight('low')).toBe(1);
    });
  });

  describe('sortByPriority', () => {
    it('sorts todos by priority (high to low)', () => {
      const todos = [
        createMockTodo({ id: '1', priority: 'low' }),
        createMockTodo({ id: '2', priority: 'high' }),
        createMockTodo({ id: '3', priority: 'medium' }),
      ];

      const sorted = sortByPriority(todos);
      expect(sorted.map(t => t.id)).toEqual(['2', '3', '1']);
    });

    it('maintains original array immutability', () => {
      const todos = [
        createMockTodo({ id: '1', priority: 'low' }),
        createMockTodo({ id: '2', priority: 'high' }),
      ];

      const sorted = sortByPriority(todos);
      expect(sorted).not.toBe(todos);
      expect(todos[0].id).toBe('1'); // Original order preserved
    });
  });

  describe('sortByDueDate', () => {
    it('sorts todos by due date (earliest first)', () => {
      const todos = [
        createMockTodo({ id: '1', dueDate: new Date('2023-12-25') }),
        createMockTodo({ id: '2', dueDate: new Date('2023-01-01') }),
        createMockTodo({ id: '3', dueDate: new Date('2023-06-15') }),
      ];

      const sorted = sortByDueDate(todos);
      expect(sorted.map(t => t.id)).toEqual(['2', '3', '1']);
    });

    it('places todos without due dates at the end', () => {
      const todos = [
        createMockTodo({ id: '1', dueDate: new Date('2023-12-25') }),
        createMockTodo({ id: '2', dueDate: undefined }),
        createMockTodo({ id: '3', dueDate: new Date('2023-01-01') }),
      ];

      const sorted = sortByDueDate(todos);
      expect(sorted.map(t => t.id)).toEqual(['3', '1', '2']);
    });
  });

  describe('filterByStatus', () => {
    it('filters completed todos', () => {
      const todos = [
        createMockTodo({ id: '1', completed: true }),
        createMockTodo({ id: '2', completed: false }),
        createMockTodo({ id: '3', completed: true }),
      ];

      const completed = filterByStatus(todos, true);
      expect(completed.map(t => t.id)).toEqual(['1', '3']);
    });

    it('filters active todos', () => {
      const todos = [
        createMockTodo({ id: '1', completed: true }),
        createMockTodo({ id: '2', completed: false }),
        createMockTodo({ id: '3', completed: true }),
      ];

      const active = filterByStatus(todos, false);
      expect(active.map(t => t.id)).toEqual(['2']);
    });
  });

  describe('filterByCategory', () => {
    it('filters todos by category', () => {
      const todos = [
        createMockTodo({ id: '1', categories: ['work', 'urgent'] }),
        createMockTodo({ id: '2', categories: ['personal'] }),
        createMockTodo({ id: '3', categories: ['work'] }),
      ];

      const workTodos = filterByCategory(todos, 'work');
      expect(workTodos.map(t => t.id)).toEqual(['1', '3']);
    });

    it('returns all todos when no category specified', () => {
      const todos = [
        createMockTodo({ id: '1', categories: ['work'] }),
        createMockTodo({ id: '2', categories: ['personal'] }),
      ];

      const allTodos = filterByCategory(todos, '');
      expect(allTodos).toEqual(todos);
    });

    it('returns empty array when no todos match category', () => {
      const todos = [
        createMockTodo({ id: '1', categories: ['work'] }),
        createMockTodo({ id: '2', categories: ['personal'] }),
      ];

      const filtered = filterByCategory(todos, 'nonexistent');
      expect(filtered).toEqual([]);
    });
  });

  describe('searchTodos', () => {
    it('searches todos by text content', () => {
      const todos = [
        createMockTodo({ id: '1', text: 'Buy groceries' }),
        createMockTodo({ id: '2', text: 'Walk the dog' }),
        createMockTodo({ id: '3', text: 'Buy coffee' }),
      ];

      const results = searchTodos(todos, 'buy');
      expect(results.map(t => t.id)).toEqual(['1', '3']);
    });

    it('searches todos by category', () => {
      const todos = [
        createMockTodo({ id: '1', text: 'Task 1', categories: ['work'] }),
        createMockTodo({ id: '2', text: 'Task 2', categories: ['personal'] }),
        createMockTodo({ id: '3', text: 'Task 3', categories: ['work', 'urgent'] }),
      ];

      const results = searchTodos(todos, 'work');
      expect(results.map(t => t.id)).toEqual(['1', '3']);
    });

    it('is case insensitive', () => {
      const todos = [
        createMockTodo({ id: '1', text: 'Buy Groceries' }),
        createMockTodo({ id: '2', text: 'walk the dog' }),
      ];

      const results = searchTodos(todos, 'BUY');
      expect(results.map(t => t.id)).toEqual(['1']);
    });

    it('returns all todos when search text is empty', () => {
      const todos = [
        createMockTodo({ id: '1', text: 'Task 1' }),
        createMockTodo({ id: '2', text: 'Task 2' }),
      ];

      const results = searchTodos(todos, '');
      expect(results).toEqual(todos);
    });
  });

  describe('getUniqueCategories', () => {
    it('extracts unique categories from todos', () => {
      const todos = [
        createMockTodo({ categories: ['work', 'urgent'] }),
        createMockTodo({ categories: ['personal'] }),
        createMockTodo({ categories: ['work', 'project'] }),
      ];

      const categories = getUniqueCategories(todos);
      expect(categories.sort()).toEqual(['personal', 'project', 'urgent', 'work']);
    });

    it('returns empty array for todos without categories', () => {
      const todos = [
        createMockTodo({ categories: [] }),
        createMockTodo({ categories: [] }),
      ];

      const categories = getUniqueCategories(todos);
      expect(categories).toEqual([]);
    });

    it('handles empty todo list', () => {
      const categories = getUniqueCategories([]);
      expect(categories).toEqual([]);
    });
  });

  describe('getCategoryColor', () => {
    it('returns consistent color for same category', () => {
      const color1 = getCategoryColor('work');
      const color2 = getCategoryColor('work');
      expect(color1).toBe(color2);
    });

    it('returns different colors for different categories', () => {
      const workColor = getCategoryColor('work');
      const personalColor = getCategoryColor('personal');
      expect(workColor).not.toBe(personalColor);
    });

    it('returns valid Tailwind CSS classes', () => {
      const color = getCategoryColor('test');
      expect(color).toMatch(/^bg-\w+-\d+ text-\w+-\d+$/);
    });
  });

  describe('calculateStats', () => {
    it('calculates correct statistics', () => {
      const now = new Date();
      const overdue = new Date(now.getTime() - 24 * 60 * 60 * 1000); // Yesterday
      const dueSoon = new Date(now.getTime() + 12 * 60 * 60 * 1000); // 12 hours from now

      const todos = [
        createMockTodo({ id: '1', completed: true }),
        createMockTodo({ id: '2', completed: false }),
        createMockTodo({ id: '3', completed: true }),
        createMockTodo({ id: '4', completed: false, dueDate: overdue }),
        createMockTodo({ id: '5', completed: false, dueDate: dueSoon }),
      ];

      const stats = calculateStats(todos);
      
      expect(stats.total).toBe(5);
      expect(stats.completed).toBe(2);
      expect(stats.active).toBe(3);
      expect(stats.overdue).toBe(1);
      expect(stats.dueSoon).toBe(1);
      expect(stats.completionRate).toBe(40); // 2/5 * 100
    });

    it('handles empty todo list', () => {
      const stats = calculateStats([]);
      
      expect(stats.total).toBe(0);
      expect(stats.completed).toBe(0);
      expect(stats.active).toBe(0);
      expect(stats.overdue).toBe(0);
      expect(stats.dueSoon).toBe(0);
      expect(stats.completionRate).toBe(0);
    });

    it('calculates 100% completion rate', () => {
      const todos = [
        createMockTodo({ id: '1', completed: true }),
        createMockTodo({ id: '2', completed: true }),
      ];

      const stats = calculateStats(todos);
      expect(stats.completionRate).toBe(100);
    });

    it('rounds completion rate correctly', () => {
      const todos = [
        createMockTodo({ id: '1', completed: true }),
        createMockTodo({ id: '2', completed: false }),
        createMockTodo({ id: '3', completed: false }),
      ];

      const stats = calculateStats(todos);
      expect(stats.completionRate).toBe(33); // 1/3 * 100 = 33.33... rounded to 33
    });
  });
});
