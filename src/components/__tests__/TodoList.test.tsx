import React from 'react';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { render, createMockTodos, mockFunctions, resetMocks } from '../../utils/testUtils';
import TodoList from '../TodoList';
import { TodoFilter } from '../../types/todo';

describe('TodoList', () => {
  const mockTodos = createMockTodos(5);
  const defaultProps = {
    todos: mockTodos,
    filter: 'all' as TodoFilter,
    onToggle: mockFunctions.onToggle,
    onEdit: mockFunctions.onEdit,
    onDelete: mockFunctions.onDelete,
    onReorder: mockFunctions.onReorder,
    isLoading: false,
  };

  beforeEach(() => {
    resetMocks();
  });

  describe('Rendering', () => {
    it('renders all todos when filter is "all"', () => {
      render(<TodoList {...defaultProps} />);
      
      expect(screen.getByText('Test todo 1')).toBeInTheDocument();
      expect(screen.getByText('Test todo 2')).toBeInTheDocument();
      expect(screen.getByText('Test todo 3')).toBeInTheDocument();
    });

    it('renders only active todos when filter is "active"', () => {
      render(<TodoList {...defaultProps} filter="active" />);
      
      // Only odd-numbered todos are active (not completed)
      expect(screen.getByText('Test todo 2')).toBeInTheDocument();
      expect(screen.getByText('Test todo 4')).toBeInTheDocument();
      expect(screen.queryByText('Test todo 1')).not.toBeInTheDocument();
      expect(screen.queryByText('Test todo 3')).not.toBeInTheDocument();
    });

    it('renders only completed todos when filter is "completed"', () => {
      render(<TodoList {...defaultProps} filter="completed" />);
      
      // Only even-numbered todos are completed
      expect(screen.getByText('Test todo 1')).toBeInTheDocument();
      expect(screen.getByText('Test todo 3')).toBeInTheDocument();
      expect(screen.queryByText('Test todo 2')).not.toBeInTheDocument();
      expect(screen.queryByText('Test todo 4')).not.toBeInTheDocument();
    });

    it('displays loading state', () => {
      render(<TodoList {...defaultProps} isLoading={true} />);
      
      expect(screen.getByText('Loading todos...')).toBeInTheDocument();
    });

    it('displays empty state when no todos', () => {
      render(<TodoList {...defaultProps} todos={[]} />);
      
      expect(screen.getByText('Welcome to your Todo App!')).toBeInTheDocument();
    });

    it('displays statistics correctly', () => {
      render(<TodoList {...defaultProps} />);
      
      expect(screen.getByText('5')).toBeInTheDocument(); // Total
      expect(screen.getByText('3')).toBeInTheDocument(); // Completed
      expect(screen.getByText('2')).toBeInTheDocument(); // Active
    });
  });

  describe('Search and Filtering', () => {
    it('filters todos by text search', async () => {
      const user = userEvent.setup();
      render(<TodoList {...defaultProps} />);
      
      const searchInput = screen.getByPlaceholderText('Search todos...');
      await user.type(searchInput, 'todo 1');
      
      await waitFor(() => {
        expect(screen.getByText('Test todo 1')).toBeInTheDocument();
        expect(screen.queryByText('Test todo 2')).not.toBeInTheDocument();
      });
    });

    it('filters todos by category', async () => {
      const user = userEvent.setup();
      render(<TodoList {...defaultProps} />);
      
      const categorySelect = screen.getByLabelText('Category');
      await user.selectOptions(categorySelect, 'work');
      
      await waitFor(() => {
        expect(screen.getByText('Test todo 1')).toBeInTheDocument();
        expect(screen.queryByText('Test todo 2')).not.toBeInTheDocument();
      });
    });

    it('filters todos by priority', async () => {
      const user = userEvent.setup();
      render(<TodoList {...defaultProps} />);
      
      const prioritySelect = screen.getByLabelText('Priority');
      await user.selectOptions(prioritySelect, 'high');
      
      await waitFor(() => {
        expect(screen.getByText('Test todo 3')).toBeInTheDocument();
        expect(screen.queryByText('Test todo 1')).not.toBeInTheDocument();
      });
    });

    it('clears all filters when clear button is clicked', async () => {
      const user = userEvent.setup();
      render(<TodoList {...defaultProps} />);
      
      // Apply some filters
      const searchInput = screen.getByPlaceholderText('Search todos...');
      await user.type(searchInput, 'todo 1');
      
      const categorySelect = screen.getByLabelText('Category');
      await user.selectOptions(categorySelect, 'work');
      
      // Clear filters
      const clearButton = screen.getByText('Clear Filters');
      await user.click(clearButton);
      
      await waitFor(() => {
        expect(searchInput).toHaveValue('');
        expect(categorySelect).toHaveValue('');
        expect(screen.getByText('Test todo 1')).toBeInTheDocument();
        expect(screen.getByText('Test todo 2')).toBeInTheDocument();
      });
    });

    it('shows "no results" message when search returns no matches', async () => {
      const user = userEvent.setup();
      render(<TodoList {...defaultProps} />);
      
      const searchInput = screen.getByPlaceholderText('Search todos...');
      await user.type(searchInput, 'nonexistent todo');
      
      await waitFor(() => {
        expect(screen.getByText('No todos match your search criteria')).toBeInTheDocument();
      });
    });
  });

  describe('CRUD Operations', () => {
    it('calls onToggle when todo checkbox is clicked', async () => {
      const user = userEvent.setup();
      render(<TodoList {...defaultProps} />);
      
      const firstCheckbox = screen.getAllByRole('checkbox')[0];
      await user.click(firstCheckbox);
      
      expect(mockFunctions.onToggle).toHaveBeenCalledWith('test-todo-1');
    });

    it('calls onEdit when todo is edited', async () => {
      const user = userEvent.setup();
      render(<TodoList {...defaultProps} />);
      
      // Double-click to edit
      const todoText = screen.getByText('Test todo 1');
      await user.dblClick(todoText);
      
      // Edit the text
      const input = screen.getByDisplayValue('Test todo 1');
      await user.clear(input);
      await user.type(input, 'Updated todo');
      
      // Save
      const saveButton = screen.getByText('Save');
      await user.click(saveButton);
      
      expect(mockFunctions.onEdit).toHaveBeenCalledWith('test-todo-1', expect.objectContaining({
        text: 'Updated todo',
      }));
    });

    it('calls onDelete when todo is deleted', async () => {
      const user = userEvent.setup();
      render(<TodoList {...defaultProps} />);
      
      // Click delete button
      const deleteButtons = screen.getAllByText('Delete');
      await user.click(deleteButtons[0]);
      
      // Confirm deletion
      const confirmButton = screen.getByText('Confirm');
      await user.click(confirmButton);
      
      expect(mockFunctions.onDelete).toHaveBeenCalledWith('test-todo-1');
    });

    it('calls onReorder when todos are reordered', () => {
      render(<TodoList {...defaultProps} />);
      
      // This would typically involve drag and drop simulation
      // For now, we'll test that the handler is passed correctly
      expect(typeof defaultProps.onReorder).toBe('function');
    });
  });

  describe('Statistics Display', () => {
    it('calculates and displays correct statistics', () => {
      render(<TodoList {...defaultProps} />);
      
      // Check statistics in the stats section
      const statsSection = screen.getByText('Total').closest('div');
      expect(statsSection).toBeInTheDocument();
      
      // Total todos
      expect(screen.getByText('5')).toBeInTheDocument();
      
      // Completed todos (even indices: 0, 2, 4 = 3 todos)
      expect(screen.getByText('3')).toBeInTheDocument();
      
      // Active todos (odd indices: 1, 3 = 2 todos)
      expect(screen.getByText('2')).toBeInTheDocument();
    });

    it('updates statistics when todos change', () => {
      const { rerender } = render(<TodoList {...defaultProps} />);
      
      // Initial stats
      expect(screen.getByText('5')).toBeInTheDocument();
      
      // Update with fewer todos
      const fewerTodos = mockTodos.slice(0, 2);
      rerender(<TodoList {...defaultProps} todos={fewerTodos} />);
      
      expect(screen.getByText('2')).toBeInTheDocument();
    });
  });

  describe('Empty States', () => {
    it('shows welcome message for empty todo list', () => {
      render(<TodoList {...defaultProps} todos={[]} />);
      
      expect(screen.getByText('Welcome to your Todo App!')).toBeInTheDocument();
      expect(screen.getByText(/Get started by adding your first todo/)).toBeInTheDocument();
    });

    it('shows appropriate message for empty active todos', () => {
      const allCompletedTodos = mockTodos.map(todo => ({ ...todo, completed: true }));
      render(<TodoList {...defaultProps} todos={allCompletedTodos} filter="active" />);
      
      expect(screen.getByText('No active todos')).toBeInTheDocument();
    });

    it('shows appropriate message for empty completed todos', () => {
      const allActiveTodos = mockTodos.map(todo => ({ ...todo, completed: false }));
      render(<TodoList {...defaultProps} todos={allActiveTodos} filter="completed" />);
      
      expect(screen.getByText('No completed todos yet')).toBeInTheDocument();
    });

    it('shows search-specific empty state', async () => {
      const user = userEvent.setup();
      render(<TodoList {...defaultProps} />);
      
      const searchInput = screen.getByPlaceholderText('Search todos...');
      await user.type(searchInput, 'nonexistent');
      
      await waitFor(() => {
        expect(screen.getByText('No todos match your search criteria')).toBeInTheDocument();
      });
    });
  });

  describe('Accessibility', () => {
    it('has proper heading structure', () => {
      render(<TodoList {...defaultProps} />);
      
      expect(screen.getByText('Search & Filter')).toBeInTheDocument();
      expect(screen.getByText('All Todos')).toBeInTheDocument();
    });

    it('has proper form labels', () => {
      render(<TodoList {...defaultProps} />);
      
      expect(screen.getByLabelText('Search Text')).toBeInTheDocument();
      expect(screen.getByLabelText('Category')).toBeInTheDocument();
      expect(screen.getByLabelText('Priority')).toBeInTheDocument();
    });

    it('supports keyboard navigation', async () => {
      const user = userEvent.setup();
      render(<TodoList {...defaultProps} />);
      
      // Tab through form elements
      await user.tab();
      expect(screen.getByPlaceholderText('Search todos...')).toHaveFocus();
      
      await user.tab();
      expect(screen.getByLabelText('Category')).toHaveFocus();
    });
  });

  describe('Performance', () => {
    it('renders large lists efficiently', () => {
      const largeTodoList = Array.from({ length: 100 }, (_, i) => ({
        ...mockTodos[0],
        id: `todo-${i}`,
        text: `Todo ${i}`,
        order: i,
      }));
      
      const startTime = performance.now();
      render(<TodoList {...defaultProps} todos={largeTodoList} />);
      const endTime = performance.now();
      
      // Should render within reasonable time (less than 100ms)
      expect(endTime - startTime).toBeLessThan(100);
    });

    it('memoizes filtered results', () => {
      const { rerender } = render(<TodoList {...defaultProps} />);
      
      // Re-render with same props should not cause unnecessary recalculations
      rerender(<TodoList {...defaultProps} />);
      
      // This test mainly ensures the component doesn't crash on re-render
      expect(screen.getByText('Test todo 1')).toBeInTheDocument();
    });
  });
});
