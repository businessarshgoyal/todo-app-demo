import React from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { ThemeProvider } from '../contexts/ThemeContext';
import { Todo, Priority } from '../types/todo';

// Custom render function with providers
const AllTheProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <ThemeProvider>
      {children}
    </ThemeProvider>
  );
};

const customRender = (
  ui: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => render(ui, { wrapper: AllTheProviders, ...options });

// Re-export everything
export * from '@testing-library/react';
export { customRender as render };

// Test data factories
export const createMockTodo = (overrides: Partial<Todo> = {}): Todo => ({
  id: 'test-todo-1',
  text: 'Test todo item',
  completed: false,
  createdAt: new Date('2023-01-01T10:00:00Z'),
  dueDate: undefined,
  priority: 'medium' as Priority,
  categories: [],
  order: 0,
  ...overrides,
});

export const createMockTodos = (count: number = 3): Todo[] => {
  return Array.from({ length: count }, (_, index) => 
    createMockTodo({
      id: `test-todo-${index + 1}`,
      text: `Test todo ${index + 1}`,
      order: index,
      priority: ['low', 'medium', 'high'][index % 3] as Priority,
      completed: index % 2 === 0,
      categories: index === 0 ? ['work'] : index === 1 ? ['personal', 'urgent'] : [],
    })
  );
};

// Mock functions
export const mockFunctions = {
  onToggle: jest.fn(),
  onEdit: jest.fn(),
  onDelete: jest.fn(),
  onAdd: jest.fn(),
  onReorder: jest.fn(),
  onDragStart: jest.fn(),
  onDragOver: jest.fn(),
  onDrop: jest.fn(),
};

// Reset all mocks
export const resetMocks = () => {
  Object.values(mockFunctions).forEach(mock => mock.mockReset());
  jest.clearAllMocks();
};
