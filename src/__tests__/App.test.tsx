import React from 'react';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { render } from '../utils/testUtils';
import App from '../App';

// Mock localStorage
const mockLocalStorage = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};

Object.defineProperty(window, 'localStorage', {
  value: mockLocalStorage,
});

describe('App Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockLocalStorage.getItem.mockReturnValue(null);
  });

  describe('Initial Render', () => {
    it('renders the main app components', async () => {
      render(<App />);
      
      await waitFor(() => {
        expect(screen.getByText('✅ Todo App')).toBeInTheDocument();
      });
      
      expect(screen.getByText(/what needs to be done/i)).toBeInTheDocument();
      expect(screen.getByText('All')).toBeInTheDocument();
      expect(screen.getByText('Active')).toBeInTheDocument();
      expect(screen.getByText('Completed')).toBeInTheDocument();
    });

    it('shows loading state initially', () => {
      render(<App />);
      
      expect(screen.getByText('Loading your todos...')).toBeInTheDocument();
    });

    it('shows empty state after loading when no todos', async () => {
      render(<App />);
      
      await waitFor(() => {
        expect(screen.getByText('Welcome to your Todo App!')).toBeInTheDocument();
      });
    });

    it('displays correct initial statistics', async () => {
      render(<App />);
      
      await waitFor(() => {
        expect(screen.getByText('0 total')).toBeInTheDocument();
        expect(screen.getByText('0 done')).toBeInTheDocument();
      });
    });
  });

  describe('Todo Management', () => {
    it('adds a new todo', async () => {
      const user = userEvent.setup();
      render(<App />);
      
      await waitFor(() => {
        expect(screen.getByPlaceholderText('Enter a new todo...')).toBeInTheDocument();
      });
      
      const input = screen.getByPlaceholderText('Enter a new todo...');
      const addButton = screen.getByText('Add Todo');
      
      await user.type(input, 'Test todo item');
      await user.click(addButton);
      
      await waitFor(() => {
        expect(screen.getByText('Test todo item')).toBeInTheDocument();
      });
    });

    it('toggles todo completion', async () => {
      const user = userEvent.setup();
      render(<App />);
      
      await waitFor(() => {
        expect(screen.getByPlaceholderText('Enter a new todo...')).toBeInTheDocument();
      });
      
      // Add a todo
      const input = screen.getByPlaceholderText('Enter a new todo...');
      await user.type(input, 'Toggle test todo');
      await user.click(screen.getByText('Add Todo'));
      
      await waitFor(() => {
        expect(screen.getByText('Toggle test todo')).toBeInTheDocument();
      });
      
      // Toggle completion
      const checkbox = screen.getByRole('checkbox');
      await user.click(checkbox);
      
      await waitFor(() => {
        expect(checkbox).toBeChecked();
      });
    });

    it('edits a todo', async () => {
      const user = userEvent.setup();
      render(<App />);
      
      await waitFor(() => {
        expect(screen.getByPlaceholderText('Enter a new todo...')).toBeInTheDocument();
      });
      
      // Add a todo
      const input = screen.getByPlaceholderText('Enter a new todo...');
      await user.type(input, 'Original todo text');
      await user.click(screen.getByText('Add Todo'));
      
      await waitFor(() => {
        expect(screen.getByText('Original todo text')).toBeInTheDocument();
      });
      
      // Edit the todo
      const todoText = screen.getByText('Original todo text');
      await user.dblClick(todoText);
      
      const editInput = screen.getByDisplayValue('Original todo text');
      await user.clear(editInput);
      await user.type(editInput, 'Edited todo text');
      await user.click(screen.getByText('Save'));
      
      await waitFor(() => {
        expect(screen.getByText('Edited todo text')).toBeInTheDocument();
        expect(screen.queryByText('Original todo text')).not.toBeInTheDocument();
      });
    });

    it('deletes a todo', async () => {
      const user = userEvent.setup();
      render(<App />);
      
      await waitFor(() => {
        expect(screen.getByPlaceholderText('Enter a new todo...')).toBeInTheDocument();
      });
      
      // Add a todo
      const input = screen.getByPlaceholderText('Enter a new todo...');
      await user.type(input, 'Todo to delete');
      await user.click(screen.getByText('Add Todo'));
      
      await waitFor(() => {
        expect(screen.getByText('Todo to delete')).toBeInTheDocument();
      });
      
      // Delete the todo
      const deleteButton = screen.getByText('Delete');
      await user.click(deleteButton);
      
      const confirmButton = screen.getByText('Confirm');
      await user.click(confirmButton);
      
      await waitFor(() => {
        expect(screen.queryByText('Todo to delete')).not.toBeInTheDocument();
      });
    });
  });

  describe('Filtering', () => {
    beforeEach(async () => {
      const user = userEvent.setup();
      render(<App />);
      
      await waitFor(() => {
        expect(screen.getByPlaceholderText('Enter a new todo...')).toBeInTheDocument();
      });
      
      // Add multiple todos
      const input = screen.getByPlaceholderText('Enter a new todo...');
      
      await user.type(input, 'Active todo 1');
      await user.click(screen.getByText('Add Todo'));
      
      await user.type(input, 'Active todo 2');
      await user.click(screen.getByText('Add Todo'));
      
      await user.type(input, 'Completed todo');
      await user.click(screen.getByText('Add Todo'));
      
      // Complete one todo
      const checkboxes = screen.getAllByRole('checkbox');
      await user.click(checkboxes[2]); // Complete the last todo
      
      await waitFor(() => {
        expect(checkboxes[2]).toBeChecked();
      });
    });

    it('filters active todos', async () => {
      const user = userEvent.setup();
      
      const activeButton = screen.getByText('Active');
      await user.click(activeButton);
      
      await waitFor(() => {
        expect(screen.getByText('Active todo 1')).toBeInTheDocument();
        expect(screen.getByText('Active todo 2')).toBeInTheDocument();
        expect(screen.queryByText('Completed todo')).not.toBeInTheDocument();
      });
    });

    it('filters completed todos', async () => {
      const user = userEvent.setup();
      
      const completedButton = screen.getByText('Completed');
      await user.click(completedButton);
      
      await waitFor(() => {
        expect(screen.getByText('Completed todo')).toBeInTheDocument();
        expect(screen.queryByText('Active todo 1')).not.toBeInTheDocument();
        expect(screen.queryByText('Active todo 2')).not.toBeInTheDocument();
      });
    });

    it('shows all todos when "All" filter is selected', async () => {
      const user = userEvent.setup();
      
      // First switch to Active, then back to All
      await user.click(screen.getByText('Active'));
      await user.click(screen.getByText('All'));
      
      await waitFor(() => {
        expect(screen.getByText('Active todo 1')).toBeInTheDocument();
        expect(screen.getByText('Active todo 2')).toBeInTheDocument();
        expect(screen.getByText('Completed todo')).toBeInTheDocument();
      });
    });
  });

  describe('Search Functionality', () => {
    beforeEach(async () => {
      const user = userEvent.setup();
      render(<App />);
      
      await waitFor(() => {
        expect(screen.getByPlaceholderText('Enter a new todo...')).toBeInTheDocument();
      });
      
      // Add todos with different content
      const input = screen.getByPlaceholderText('Enter a new todo...');
      
      await user.type(input, 'Buy groceries');
      await user.click(screen.getByText('Add Todo'));
      
      await user.type(input, 'Walk the dog');
      await user.click(screen.getByText('Add Todo'));
      
      await user.type(input, 'Buy coffee');
      await user.click(screen.getByText('Add Todo'));
    });

    it('searches todos by text', async () => {
      const user = userEvent.setup();
      
      const searchInput = screen.getByPlaceholderText('Search todos...');
      await user.type(searchInput, 'buy');
      
      await waitFor(() => {
        expect(screen.getByText('Buy groceries')).toBeInTheDocument();
        expect(screen.getByText('Buy coffee')).toBeInTheDocument();
        expect(screen.queryByText('Walk the dog')).not.toBeInTheDocument();
      });
    });

    it('clears search results', async () => {
      const user = userEvent.setup();
      
      const searchInput = screen.getByPlaceholderText('Search todos...');
      await user.type(searchInput, 'buy');
      
      await waitFor(() => {
        expect(screen.queryByText('Walk the dog')).not.toBeInTheDocument();
      });
      
      const clearButton = screen.getByText('Clear Filters');
      await user.click(clearButton);
      
      await waitFor(() => {
        expect(screen.getByText('Walk the dog')).toBeInTheDocument();
      });
    });
  });

  describe('Statistics Updates', () => {
    it('updates statistics when todos are added', async () => {
      const user = userEvent.setup();
      render(<App />);
      
      await waitFor(() => {
        expect(screen.getByText('0 total')).toBeInTheDocument();
      });
      
      // Add a todo
      const input = screen.getByPlaceholderText('Enter a new todo...');
      await user.type(input, 'First todo');
      await user.click(screen.getByText('Add Todo'));
      
      await waitFor(() => {
        expect(screen.getByText('1 total')).toBeInTheDocument();
        expect(screen.getByText('0 done')).toBeInTheDocument();
      });
    });

    it('updates statistics when todos are completed', async () => {
      const user = userEvent.setup();
      render(<App />);
      
      await waitFor(() => {
        expect(screen.getByPlaceholderText('Enter a new todo...')).toBeInTheDocument();
      });
      
      // Add and complete a todo
      const input = screen.getByPlaceholderText('Enter a new todo...');
      await user.type(input, 'Todo to complete');
      await user.click(screen.getByText('Add Todo'));
      
      const checkbox = screen.getByRole('checkbox');
      await user.click(checkbox);
      
      await waitFor(() => {
        expect(screen.getByText('1 total')).toBeInTheDocument();
        expect(screen.getByText('1 done')).toBeInTheDocument();
      });
    });
  });

  describe('Clear Completed', () => {
    it('shows clear completed button when there are completed todos', async () => {
      const user = userEvent.setup();
      render(<App />);
      
      await waitFor(() => {
        expect(screen.getByPlaceholderText('Enter a new todo...')).toBeInTheDocument();
      });
      
      // Add and complete a todo
      const input = screen.getByPlaceholderText('Enter a new todo...');
      await user.type(input, 'Todo to complete');
      await user.click(screen.getByText('Add Todo'));
      
      const checkbox = screen.getByRole('checkbox');
      await user.click(checkbox);
      
      await waitFor(() => {
        expect(screen.getByText(/Clear Completed/)).toBeInTheDocument();
      });
    });

    it('clears completed todos when button is clicked', async () => {
      const user = userEvent.setup();
      render(<App />);
      
      await waitFor(() => {
        expect(screen.getByPlaceholderText('Enter a new todo...')).toBeInTheDocument();
      });
      
      // Add todos
      const input = screen.getByPlaceholderText('Enter a new todo...');
      await user.type(input, 'Active todo');
      await user.click(screen.getByText('Add Todo'));
      
      await user.type(input, 'Completed todo');
      await user.click(screen.getByText('Add Todo'));
      
      // Complete one todo
      const checkboxes = screen.getAllByRole('checkbox');
      await user.click(checkboxes[1]);
      
      await waitFor(() => {
        expect(screen.getByText(/Clear Completed/)).toBeInTheDocument();
      });
      
      // Clear completed
      const clearButton = screen.getByText(/Clear Completed/);
      await user.click(clearButton);
      
      await waitFor(() => {
        expect(screen.getByText('Active todo')).toBeInTheDocument();
        expect(screen.queryByText('Completed todo')).not.toBeInTheDocument();
      });
    });
  });

  describe('LocalStorage Integration', () => {
    it('saves todos to localStorage', async () => {
      const user = userEvent.setup();
      render(<App />);
      
      await waitFor(() => {
        expect(screen.getByPlaceholderText('Enter a new todo...')).toBeInTheDocument();
      });
      
      const input = screen.getByPlaceholderText('Enter a new todo...');
      await user.type(input, 'Persistent todo');
      await user.click(screen.getByText('Add Todo'));
      
      await waitFor(() => {
        expect(mockLocalStorage.setItem).toHaveBeenCalledWith(
          'todos-app-data',
          expect.stringContaining('Persistent todo')
        );
      });
    });

    it('loads todos from localStorage on mount', async () => {
      const storedTodos = [
        {
          id: 'stored-1',
          text: 'Stored todo',
          completed: false,
          createdAt: '2023-01-01T10:00:00Z',
          priority: 'medium',
          categories: [],
          order: 0,
        }
      ];
      
      mockLocalStorage.getItem.mockReturnValue(JSON.stringify(storedTodos));
      
      render(<App />);
      
      await waitFor(() => {
        expect(screen.getByText('Stored todo')).toBeInTheDocument();
      });
    });
  });

  describe('Theme Toggle', () => {
    it('renders theme toggle button', async () => {
      render(<App />);
      
      await waitFor(() => {
        expect(screen.getByLabelText(/switch to/i)).toBeInTheDocument();
      });
    });

    it('toggles theme when clicked', async () => {
      const user = userEvent.setup();
      render(<App />);
      
      await waitFor(() => {
        expect(screen.getByLabelText(/switch to/i)).toBeInTheDocument();
      });
      
      const themeToggle = screen.getByLabelText(/switch to/i);
      await user.click(themeToggle);
      
      // Theme should toggle (this would be more thoroughly tested in theme context tests)
      expect(themeToggle).toBeInTheDocument();
    });
  });

  describe('Responsive Design', () => {
    it('renders mobile-friendly layout', async () => {
      // Mock mobile viewport
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 375,
      });
      
      render(<App />);
      
      await waitFor(() => {
        expect(screen.getByText('✅ Todo App')).toBeInTheDocument();
      });
      
      // App should render without errors on mobile
      expect(screen.getByPlaceholderText('Enter a new todo...')).toBeInTheDocument();
    });
  });
});
