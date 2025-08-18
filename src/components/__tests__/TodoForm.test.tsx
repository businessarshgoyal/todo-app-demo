import React from 'react';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { render, mockFunctions, resetMocks } from '../../utils/testUtils';
import TodoForm from '../TodoForm';

describe('TodoForm', () => {
  const defaultProps = {
    onAdd: mockFunctions.onAdd,
    availableCategories: ['work', 'personal', 'urgent'],
  };

  beforeEach(() => {
    resetMocks();
  });

  describe('Rendering', () => {
    it('renders the main input field', () => {
      render(<TodoForm {...defaultProps} />);
      
      expect(screen.getByLabelText(/what needs to be done/i)).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Enter a new todo...')).toBeInTheDocument();
    });

    it('renders priority buttons', () => {
      render(<TodoForm {...defaultProps} />);
      
      expect(screen.getByText('🟢 Low')).toBeInTheDocument();
      expect(screen.getByText('🟡 Medium')).toBeInTheDocument();
      expect(screen.getByText('🔴 High')).toBeInTheDocument();
    });

    it('renders submit button', () => {
      render(<TodoForm {...defaultProps} />);
      
      expect(screen.getByText('Add Todo')).toBeInTheDocument();
    });

    it('shows medium priority as default', () => {
      render(<TodoForm {...defaultProps} />);
      
      const mediumButton = screen.getByText('🟡 Medium');
      expect(mediumButton).toHaveClass('border-yellow-500');
    });

    it('disables submit button when input is empty', () => {
      render(<TodoForm {...defaultProps} />);
      
      const submitButton = screen.getByText('Add Todo');
      expect(submitButton).toBeDisabled();
    });
  });

  describe('Basic Functionality', () => {
    it('enables submit button when text is entered', async () => {
      const user = userEvent.setup();
      render(<TodoForm {...defaultProps} />);
      
      const input = screen.getByPlaceholderText('Enter a new todo...');
      const submitButton = screen.getByText('Add Todo');
      
      await user.type(input, 'New todo item');
      
      expect(submitButton).not.toBeDisabled();
    });

    it('calls onAdd when form is submitted', async () => {
      const user = userEvent.setup();
      render(<TodoForm {...defaultProps} />);
      
      const input = screen.getByPlaceholderText('Enter a new todo...');
      const submitButton = screen.getByText('Add Todo');
      
      await user.type(input, 'New todo item');
      await user.click(submitButton);
      
      expect(mockFunctions.onAdd).toHaveBeenCalledWith(
        'New todo item',
        'medium',
        undefined,
        []
      );
    });

    it('submits form on Enter key press', async () => {
      const user = userEvent.setup();
      render(<TodoForm {...defaultProps} />);
      
      const input = screen.getByPlaceholderText('Enter a new todo...');
      
      await user.type(input, 'New todo item{enter}');
      
      expect(mockFunctions.onAdd).toHaveBeenCalledWith(
        'New todo item',
        'medium',
        undefined,
        []
      );
    });

    it('trims whitespace from input', async () => {
      const user = userEvent.setup();
      render(<TodoForm {...defaultProps} />);
      
      const input = screen.getByPlaceholderText('Enter a new todo...');
      const submitButton = screen.getByText('Add Todo');
      
      await user.type(input, '  New todo item  ');
      await user.click(submitButton);
      
      expect(mockFunctions.onAdd).toHaveBeenCalledWith(
        'New todo item',
        'medium',
        undefined,
        []
      );
    });

    it('resets form after submission', async () => {
      const user = userEvent.setup();
      render(<TodoForm {...defaultProps} />);
      
      const input = screen.getByPlaceholderText('Enter a new todo...');
      const submitButton = screen.getByText('Add Todo');
      
      await user.type(input, 'New todo item');
      await user.click(submitButton);
      
      expect(input).toHaveValue('');
      expect(submitButton).toBeDisabled();
    });
  });

  describe('Priority Selection', () => {
    it('changes priority when priority button is clicked', async () => {
      const user = userEvent.setup();
      render(<TodoForm {...defaultProps} />);
      
      const highButton = screen.getByText('🔴 High');
      await user.click(highButton);
      
      expect(highButton).toHaveClass('border-red-500');
      
      const input = screen.getByPlaceholderText('Enter a new todo...');
      const submitButton = screen.getByText('Add Todo');
      
      await user.type(input, 'High priority todo');
      await user.click(submitButton);
      
      expect(mockFunctions.onAdd).toHaveBeenCalledWith(
        'High priority todo',
        'high',
        undefined,
        []
      );
    });

    it('updates input border color based on priority', async () => {
      const user = userEvent.setup();
      render(<TodoForm {...defaultProps} />);
      
      const input = screen.getByPlaceholderText('Enter a new todo...');
      const highButton = screen.getByText('🔴 High');
      
      await user.click(highButton);
      
      expect(input).toHaveClass('border-red-500');
    });

    it('shows priority in preview', async () => {
      const user = userEvent.setup();
      render(<TodoForm {...defaultProps} />);
      
      const input = screen.getByPlaceholderText('Enter a new todo...');
      const lowButton = screen.getByText('🟢 Low');
      
      await user.type(input, 'Test todo');
      await user.click(lowButton);
      
      expect(screen.getByText('Test todo')).toBeInTheDocument();
      // Check for low priority indicator in preview
      const preview = screen.getByText('Preview:').closest('div');
      expect(preview).toHaveTextContent('Test todo');
    });
  });

  describe('Advanced Options', () => {
    it('shows advanced options when toggle is clicked', async () => {
      const user = userEvent.setup();
      render(<TodoForm {...defaultProps} />);
      
      const toggleButton = screen.getByText('▶ Show Advanced Options');
      await user.click(toggleButton);
      
      expect(screen.getByText('▼ Hide Advanced Options')).toBeInTheDocument();
      expect(screen.getByLabelText(/due date/i)).toBeInTheDocument();
    });

    it('hides advanced options when toggle is clicked again', async () => {
      const user = userEvent.setup();
      render(<TodoForm {...defaultProps} />);
      
      const toggleButton = screen.getByText('▶ Show Advanced Options');
      await user.click(toggleButton);
      await user.click(screen.getByText('▼ Hide Advanced Options'));
      
      expect(screen.getByText('▶ Show Advanced Options')).toBeInTheDocument();
      expect(screen.queryByLabelText(/due date/i)).not.toBeInTheDocument();
    });

    it('sets due date when date input is used', async () => {
      const user = userEvent.setup();
      render(<TodoForm {...defaultProps} />);
      
      // Show advanced options
      const toggleButton = screen.getByText('▶ Show Advanced Options');
      await user.click(toggleButton);
      
      // Set due date
      const dateInput = screen.getByLabelText(/due date/i);
      await user.type(dateInput, '2023-12-25');
      
      // Submit form
      const textInput = screen.getByPlaceholderText('Enter a new todo...');
      const submitButton = screen.getByText('Add Todo');
      
      await user.type(textInput, 'Todo with due date');
      await user.click(submitButton);
      
      expect(mockFunctions.onAdd).toHaveBeenCalledWith(
        'Todo with due date',
        'medium',
        new Date('2023-12-25'),
        []
      );
    });
  });

  describe('Categories', () => {
    it('adds new category when add button is clicked', async () => {
      const user = userEvent.setup();
      render(<TodoForm {...defaultProps} />);
      
      // Show advanced options
      const toggleButton = screen.getByText('▶ Show Advanced Options');
      await user.click(toggleButton);
      
      // Add new category
      const categoryInput = screen.getByPlaceholderText('Add new category...');
      await user.type(categoryInput, 'new-category');
      
      const addButton = screen.getByText('Add');
      await user.click(addButton);
      
      // Verify category appears in selected categories
      expect(screen.getByText('new-category')).toBeInTheDocument();
    });

    it('adds new category on Enter key press', async () => {
      const user = userEvent.setup();
      render(<TodoForm {...defaultProps} />);
      
      // Show advanced options
      const toggleButton = screen.getByText('▶ Show Advanced Options');
      await user.click(toggleButton);
      
      // Add new category with Enter key
      const categoryInput = screen.getByPlaceholderText('Add new category...');
      await user.type(categoryInput, 'enter-category{enter}');
      
      // Verify category appears
      expect(screen.getByText('enter-category')).toBeInTheDocument();
    });

    it('adds existing category when quick-add button is clicked', async () => {
      const user = userEvent.setup();
      render(<TodoForm {...defaultProps} />);
      
      // Show advanced options
      const toggleButton = screen.getByText('▶ Show Advanced Options');
      await user.click(toggleButton);
      
      // Click existing category
      const workButton = screen.getByText('+ work');
      await user.click(workButton);
      
      // Verify category appears in selected categories
      expect(screen.getByText('work')).toBeInTheDocument();
    });

    it('removes category when X button is clicked', async () => {
      const user = userEvent.setup();
      render(<TodoForm {...defaultProps} />);
      
      // Show advanced options and add category
      const toggleButton = screen.getByText('▶ Show Advanced Options');
      await user.click(toggleButton);
      
      const categoryInput = screen.getByPlaceholderText('Add new category...');
      await user.type(categoryInput, 'test-category');
      
      const addButton = screen.getByText('Add');
      await user.click(addButton);
      
      // Remove category
      const removeButton = screen.getByText('×');
      await user.click(removeButton);
      
      // Verify category is removed
      expect(screen.queryByText('test-category')).not.toBeInTheDocument();
    });

    it('prevents duplicate categories', async () => {
      const user = userEvent.setup();
      render(<TodoForm {...defaultProps} />);
      
      // Show advanced options
      const toggleButton = screen.getByText('▶ Show Advanced Options');
      await user.click(toggleButton);
      
      // Add category twice
      const categoryInput = screen.getByPlaceholderText('Add new category...');
      await user.type(categoryInput, 'duplicate');
      
      const addButton = screen.getByText('Add');
      await user.click(addButton);
      
      // Try to add same category again
      await user.type(categoryInput, 'duplicate');
      await user.click(addButton);
      
      // Should only appear once
      const categoryElements = screen.getAllByText('duplicate');
      expect(categoryElements).toHaveLength(1);
    });

    it('submits form with selected categories', async () => {
      const user = userEvent.setup();
      render(<TodoForm {...defaultProps} />);
      
      // Show advanced options
      const toggleButton = screen.getByText('▶ Show Advanced Options');
      await user.click(toggleButton);
      
      // Add categories
      const workButton = screen.getByText('+ work');
      await user.click(workButton);
      
      const categoryInput = screen.getByPlaceholderText('Add new category...');
      await user.type(categoryInput, 'custom');
      
      const addButton = screen.getByText('Add');
      await user.click(addButton);
      
      // Submit form
      const textInput = screen.getByPlaceholderText('Enter a new todo...');
      const submitButton = screen.getByText('Add Todo');
      
      await user.type(textInput, 'Todo with categories');
      await user.click(submitButton);
      
      expect(mockFunctions.onAdd).toHaveBeenCalledWith(
        'Todo with categories',
        'medium',
        undefined,
        ['work', 'custom']
      );
    });
  });

  describe('Form Preview', () => {
    it('shows preview when text is entered', async () => {
      const user = userEvent.setup();
      render(<TodoForm {...defaultProps} />);
      
      const input = screen.getByPlaceholderText('Enter a new todo...');
      await user.type(input, 'Preview test');
      
      expect(screen.getByText('Preview:')).toBeInTheDocument();
      expect(screen.getByText('Preview test')).toBeInTheDocument();
    });

    it('updates preview when priority changes', async () => {
      const user = userEvent.setup();
      render(<TodoForm {...defaultProps} />);
      
      const input = screen.getByPlaceholderText('Enter a new todo...');
      await user.type(input, 'Priority test');
      
      const highButton = screen.getByText('🔴 High');
      await user.click(highButton);
      
      const preview = screen.getByText('Preview:').closest('div');
      expect(preview).toHaveClass('border-l-4', 'border-blue-500');
    });

    it('shows due date in preview', async () => {
      const user = userEvent.setup();
      render(<TodoForm {...defaultProps} />);
      
      // Show advanced options and set due date
      const toggleButton = screen.getByText('▶ Show Advanced Options');
      await user.click(toggleButton);
      
      const dateInput = screen.getByLabelText(/due date/i);
      await user.type(dateInput, '2023-12-25');
      
      const textInput = screen.getByPlaceholderText('Enter a new todo...');
      await user.type(textInput, 'Due date test');
      
      expect(screen.getByText(/Due: 12\/25\/2023/)).toBeInTheDocument();
    });

    it('shows categories in preview', async () => {
      const user = userEvent.setup();
      render(<TodoForm {...defaultProps} />);
      
      // Show advanced options and add category
      const toggleButton = screen.getByText('▶ Show Advanced Options');
      await user.click(toggleButton);
      
      const workButton = screen.getByText('+ work');
      await user.click(workButton);
      
      const textInput = screen.getByPlaceholderText('Enter a new todo...');
      await user.type(textInput, 'Category test');
      
      expect(screen.getByText(/Categories: work/)).toBeInTheDocument();
    });
  });

  describe('Form Reset', () => {
    it('resets all fields after successful submission', async () => {
      const user = userEvent.setup();
      render(<TodoForm {...defaultProps} />);
      
      // Fill out form completely
      const textInput = screen.getByPlaceholderText('Enter a new todo...');
      await user.type(textInput, 'Complete todo');
      
      const highButton = screen.getByText('🔴 High');
      await user.click(highButton);
      
      // Show advanced options
      const toggleButton = screen.getByText('▶ Show Advanced Options');
      await user.click(toggleButton);
      
      const dateInput = screen.getByLabelText(/due date/i);
      await user.type(dateInput, '2023-12-25');
      
      const workButton = screen.getByText('+ work');
      await user.click(workButton);
      
      // Submit form
      const submitButton = screen.getByText('Add Todo');
      await user.click(submitButton);
      
      // Verify reset
      expect(textInput).toHaveValue('');
      expect(screen.getByText('🟡 Medium')).toHaveClass('border-yellow-500');
      expect(screen.getByText('▶ Show Advanced Options')).toBeInTheDocument();
      expect(screen.queryByText('Preview:')).not.toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('has proper form labels', () => {
      render(<TodoForm {...defaultProps} />);
      
      expect(screen.getByLabelText(/what needs to be done/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/priority/i)).toBeInTheDocument();
    });

    it('supports keyboard navigation', async () => {
      const user = userEvent.setup();
      render(<TodoForm {...defaultProps} />);
      
      // Tab through form elements
      await user.tab();
      expect(screen.getByPlaceholderText('Enter a new todo...')).toHaveFocus();
      
      await user.tab();
      expect(screen.getByText('🟢 Low')).toHaveFocus();
    });

    it('has proper button roles and labels', () => {
      render(<TodoForm {...defaultProps} />);
      
      expect(screen.getByRole('button', { name: /add todo/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /🟢 low/i })).toBeInTheDocument();
    });
  });
});
