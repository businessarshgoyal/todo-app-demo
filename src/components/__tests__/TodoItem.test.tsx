import React from 'react';
import { screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { render, createMockTodo, mockFunctions, resetMocks } from '../../utils/testUtils';
import TodoItem from '../TodoItem';
import { Todo } from '../../types/todo';

describe('TodoItem', () => {
  const defaultProps = {
    todo: createMockTodo(),
    onToggle: mockFunctions.onToggle,
    onEdit: mockFunctions.onEdit,
    onDelete: mockFunctions.onDelete,
    onDragStart: mockFunctions.onDragStart,
    onDragOver: mockFunctions.onDragOver,
    onDrop: mockFunctions.onDrop,
    availableCategories: ['work', 'personal', 'urgent'],
  };

  beforeEach(() => {
    resetMocks();
  });

  describe('Rendering', () => {
    it('renders todo text correctly', () => {
      render(<TodoItem {...defaultProps} />);
      expect(screen.getByText('Test todo item')).toBeInTheDocument();
    });

    it('renders completion checkbox', () => {
      render(<TodoItem {...defaultProps} />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toBeInTheDocument();
      expect(checkbox).not.toBeChecked();
    });

    it('renders completed todo with strikethrough', () => {
      const completedTodo = createMockTodo({ completed: true });
      render(<TodoItem {...defaultProps} todo={completedTodo} />);
      
      const todoText = screen.getByText('Test todo item');
      expect(todoText).toHaveClass('line-through');
    });

    it('renders priority indicator', () => {
      render(<TodoItem {...defaultProps} />);
      expect(screen.getByText('Medium')).toBeInTheDocument();
    });

    it('renders due date when present', () => {
      const todoWithDueDate = createMockTodo({
        dueDate: new Date('2023-12-25'),
      });
      render(<TodoItem {...defaultProps} todo={todoWithDueDate} />);
      
      expect(screen.getByText(/Due:/)).toBeInTheDocument();
    });

    it('renders categories as badges', () => {
      const todoWithCategories = createMockTodo({
        categories: ['work', 'urgent'],
      });
      render(<TodoItem {...defaultProps} todo={todoWithCategories} />);
      
      expect(screen.getByText('work')).toBeInTheDocument();
      expect(screen.getByText('urgent')).toBeInTheDocument();
    });

    it('shows overdue styling for overdue todos', () => {
      const overdueTodo = createMockTodo({
        dueDate: new Date('2022-01-01'), // Past date
        completed: false,
      });
      render(<TodoItem {...defaultProps} todo={overdueTodo} />);
      
      expect(screen.getByText(/Overdue:/)).toBeInTheDocument();
    });
  });

  describe('Interactions', () => {
    it('calls onToggle when checkbox is clicked', async () => {
      const user = userEvent.setup();
      render(<TodoItem {...defaultProps} />);
      
      const checkbox = screen.getByRole('checkbox');
      await user.click(checkbox);
      
      expect(mockFunctions.onToggle).toHaveBeenCalledWith('test-todo-1');
    });

    it('enters edit mode on double click', async () => {
      const user = userEvent.setup();
      render(<TodoItem {...defaultProps} />);
      
      const todoText = screen.getByText('Test todo item');
      await user.dblClick(todoText);
      
      expect(screen.getByDisplayValue('Test todo item')).toBeInTheDocument();
    });

    it('shows delete confirmation on delete button click', async () => {
      const user = userEvent.setup();
      render(<TodoItem {...defaultProps} />);
      
      const deleteButton = screen.getByText('Delete');
      await user.click(deleteButton);
      
      expect(screen.getByText('Confirm')).toBeInTheDocument();
      expect(screen.getByText('Cancel')).toBeInTheDocument();
    });

    it('calls onDelete when delete is confirmed', async () => {
      const user = userEvent.setup();
      render(<TodoItem {...defaultProps} />);
      
      const deleteButton = screen.getByText('Delete');
      await user.click(deleteButton);
      
      const confirmButton = screen.getByText('Confirm');
      await user.click(confirmButton);
      
      expect(mockFunctions.onDelete).toHaveBeenCalledWith('test-todo-1');
    });

    it('cancels delete when cancel is clicked', async () => {
      const user = userEvent.setup();
      render(<TodoItem {...defaultProps} />);
      
      const deleteButton = screen.getByText('Delete');
      await user.click(deleteButton);
      
      const cancelButton = screen.getByText('Cancel');
      await user.click(cancelButton);
      
      expect(screen.getByText('Delete')).toBeInTheDocument();
      expect(mockFunctions.onDelete).not.toHaveBeenCalled();
    });
  });

  describe('Edit Mode', () => {
    it('saves changes when save button is clicked', async () => {
      const user = userEvent.setup();
      render(<TodoItem {...defaultProps} />);
      
      // Enter edit mode
      const todoText = screen.getByText('Test todo item');
      await user.dblClick(todoText);
      
      // Edit the text
      const input = screen.getByDisplayValue('Test todo item');
      await user.clear(input);
      await user.type(input, 'Updated todo text');
      
      // Save changes
      const saveButton = screen.getByText('Save');
      await user.click(saveButton);
      
      expect(mockFunctions.onEdit).toHaveBeenCalledWith('test-todo-1', {
        text: 'Updated todo text',
        priority: 'medium',
        categories: [],
        dueDate: undefined,
      });
    });

    it('cancels edit when cancel button is clicked', async () => {
      const user = userEvent.setup();
      render(<TodoItem {...defaultProps} />);
      
      // Enter edit mode
      const todoText = screen.getByText('Test todo item');
      await user.dblClick(todoText);
      
      // Edit the text
      const input = screen.getByDisplayValue('Test todo item');
      await user.clear(input);
      await user.type(input, 'Updated todo text');
      
      // Cancel changes
      const cancelButton = screen.getByText('Cancel');
      await user.click(cancelButton);
      
      expect(screen.getByText('Test todo item')).toBeInTheDocument();
      expect(mockFunctions.onEdit).not.toHaveBeenCalled();
    });

    it('saves on Enter key press', async () => {
      const user = userEvent.setup();
      render(<TodoItem {...defaultProps} />);
      
      // Enter edit mode
      const todoText = screen.getByText('Test todo item');
      await user.dblClick(todoText);
      
      // Edit and press Enter
      const input = screen.getByDisplayValue('Test todo item');
      await user.clear(input);
      await user.type(input, 'Updated todo text{enter}');
      
      expect(mockFunctions.onEdit).toHaveBeenCalledWith('test-todo-1', {
        text: 'Updated todo text',
        priority: 'medium',
        categories: [],
        dueDate: undefined,
      });
    });

    it('cancels on Escape key press', async () => {
      const user = userEvent.setup();
      render(<TodoItem {...defaultProps} />);
      
      // Enter edit mode
      const todoText = screen.getByText('Test todo item');
      await user.dblClick(todoText);
      
      // Press Escape
      const input = screen.getByDisplayValue('Test todo item');
      await user.type(input, '{escape}');
      
      expect(screen.getByText('Test todo item')).toBeInTheDocument();
      expect(mockFunctions.onEdit).not.toHaveBeenCalled();
    });

    it('allows editing priority', async () => {
      const user = userEvent.setup();
      render(<TodoItem {...defaultProps} />);
      
      // Enter edit mode
      const todoText = screen.getByText('Test todo item');
      await user.dblClick(todoText);
      
      // Change priority
      const prioritySelect = screen.getByDisplayValue('Medium Priority');
      await user.selectOptions(prioritySelect, 'high');
      
      // Save changes
      const saveButton = screen.getByText('Save');
      await user.click(saveButton);
      
      expect(mockFunctions.onEdit).toHaveBeenCalledWith('test-todo-1', {
        text: 'Test todo item',
        priority: 'high',
        categories: [],
        dueDate: undefined,
      });
    });

    it('allows adding categories', async () => {
      const user = userEvent.setup();
      render(<TodoItem {...defaultProps} />);
      
      // Enter edit mode
      const todoText = screen.getByText('Test todo item');
      await user.dblClick(todoText);
      
      // Add a new category
      const categoryInput = screen.getByPlaceholderText('Add new category...');
      await user.type(categoryInput, 'test-category');
      
      const addButton = screen.getByText('Add');
      await user.click(addButton);
      
      // Save changes
      const saveButton = screen.getByText('Save');
      await user.click(saveButton);
      
      expect(mockFunctions.onEdit).toHaveBeenCalledWith('test-todo-1', {
        text: 'Test todo item',
        priority: 'medium',
        categories: ['test-category'],
        dueDate: undefined,
      });
    });
  });

  describe('Drag and Drop', () => {
    it('calls onDragStart when drag starts', () => {
      render(<TodoItem {...defaultProps} />);
      
      const todoItem = screen.getByText('Test todo item').closest('div');
      const dragEvent = new Event('dragstart', { bubbles: true });
      
      fireEvent(todoItem!, dragEvent);
      
      expect(mockFunctions.onDragStart).toHaveBeenCalled();
    });

    it('calls onDragOver when dragged over', () => {
      render(<TodoItem {...defaultProps} />);
      
      const todoItem = screen.getByText('Test todo item').closest('div');
      const dragEvent = new Event('dragover', { bubbles: true });
      
      fireEvent(todoItem!, dragEvent);
      
      expect(mockFunctions.onDragOver).toHaveBeenCalled();
    });

    it('calls onDrop when dropped', () => {
      render(<TodoItem {...defaultProps} />);
      
      const todoItem = screen.getByText('Test todo item').closest('div');
      const dropEvent = new Event('drop', { bubbles: true });
      
      fireEvent(todoItem!, dropEvent);
      
      expect(mockFunctions.onDrop).toHaveBeenCalled();
    });
  });

  describe('Accessibility', () => {
    it('has proper ARIA labels', () => {
      render(<TodoItem {...defaultProps} />);
      
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toBeInTheDocument();
      
      const deleteButton = screen.getByRole('button', { name: /delete/i });
      expect(deleteButton).toBeInTheDocument();
    });

    it('supports keyboard navigation', async () => {
      const user = userEvent.setup();
      render(<TodoItem {...defaultProps} />);
      
      const checkbox = screen.getByRole('checkbox');
      
      // Tab to checkbox and press space
      await user.tab();
      expect(checkbox).toHaveFocus();
      
      await user.keyboard(' ');
      expect(mockFunctions.onToggle).toHaveBeenCalled();
    });
  });
});
