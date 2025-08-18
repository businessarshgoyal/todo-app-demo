import { renderHook, act } from '@testing-library/react';
import { useLocalStorage, useTodosStorage } from '../useLocalStorage';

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

describe('useLocalStorage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockLocalStorage.getItem.mockReturnValue(null);
  });

  describe('Initial State', () => {
    it('returns initial value when localStorage is empty', async () => {
      mockLocalStorage.getItem.mockReturnValue(null);
      
      const { result } = renderHook(() => useLocalStorage('test-key', 'initial-value'));
      
      // Wait for loading to complete
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });
      
      const [value, , isLoading] = result.current;
      expect(value).toBe('initial-value');
      expect(isLoading).toBe(false);
    });

    it('returns stored value when localStorage has data', async () => {
      mockLocalStorage.getItem.mockReturnValue(JSON.stringify('stored-value'));
      
      const { result } = renderHook(() => useLocalStorage('test-key', 'initial-value'));
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });
      
      const [value, , isLoading] = result.current;
      expect(value).toBe('stored-value');
      expect(isLoading).toBe(false);
    });

    it('handles complex objects', async () => {
      const storedObject = { name: 'John', age: 30 };
      mockLocalStorage.getItem.mockReturnValue(JSON.stringify(storedObject));
      
      const { result } = renderHook(() => useLocalStorage('test-key', {}));
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });
      
      const [value] = result.current;
      expect(value).toEqual(storedObject);
    });
  });

  describe('Setting Values', () => {
    it('updates state and localStorage when setValue is called', async () => {
      const { result } = renderHook(() => useLocalStorage('test-key', 'initial'));
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });
      
      act(() => {
        const [, setValue] = result.current;
        setValue('new-value');
      });
      
      const [value] = result.current;
      expect(value).toBe('new-value');
      expect(mockLocalStorage.setItem).toHaveBeenCalledWith('test-key', JSON.stringify('new-value'));
    });

    it('supports functional updates', async () => {
      mockLocalStorage.getItem.mockReturnValue(JSON.stringify(5));
      
      const { result } = renderHook(() => useLocalStorage('test-key', 0));
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });
      
      act(() => {
        const [, setValue] = result.current;
        setValue(prev => prev + 1);
      });
      
      const [value] = result.current;
      expect(value).toBe(6);
    });

    it('handles arrays correctly', async () => {
      const { result } = renderHook(() => useLocalStorage('test-key', []));
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });
      
      act(() => {
        const [, setValue] = result.current;
        setValue(['item1', 'item2']);
      });
      
      const [value] = result.current;
      expect(value).toEqual(['item1', 'item2']);
      expect(mockLocalStorage.setItem).toHaveBeenCalledWith(
        'test-key', 
        JSON.stringify(['item1', 'item2'])
      );
    });
  });

  describe('Error Handling', () => {
    it('handles JSON parse errors gracefully', async () => {
      mockLocalStorage.getItem.mockReturnValue('invalid-json');
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      
      const { result } = renderHook(() => useLocalStorage('test-key', 'fallback'));
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });
      
      const [value, , isLoading, error] = result.current;
      expect(value).toBe('fallback');
      expect(isLoading).toBe(false);
      expect(error).toBeTruthy();
      expect(consoleSpy).toHaveBeenCalled();
      
      consoleSpy.mockRestore();
    });

    it('handles localStorage setItem errors', async () => {
      mockLocalStorage.setItem.mockImplementation(() => {
        throw new Error('Storage quota exceeded');
      });
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      
      const { result } = renderHook(() => useLocalStorage('test-key', 'initial'));
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });
      
      act(() => {
        const [, setValue] = result.current;
        setValue('new-value');
      });
      
      const [, , , error] = result.current;
      expect(error).toBe('Storage quota exceeded');
      expect(consoleSpy).toHaveBeenCalled();
      
      consoleSpy.mockRestore();
    });

    it('clears error when successful operation occurs', async () => {
      // First, cause an error
      mockLocalStorage.getItem.mockReturnValue('invalid-json');
      
      const { result } = renderHook(() => useLocalStorage('test-key', 'initial'));
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });
      
      // Verify error exists
      expect(result.current[3]).toBeTruthy();
      
      // Now perform successful operation
      mockLocalStorage.setItem.mockImplementation(() => {});
      
      act(() => {
        const [, setValue] = result.current;
        setValue('success');
      });
      
      // Error should be cleared
      const [, , , error] = result.current;
      expect(error).toBeNull();
    });
  });

  describe('Loading State', () => {
    it('starts with loading true and sets to false after load', async () => {
      const { result } = renderHook(() => useLocalStorage('test-key', 'initial'));
      
      // Initially loading
      expect(result.current[2]).toBe(true);
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });
      
      // Loading complete
      expect(result.current[2]).toBe(false);
    });

    it('maintains loading state during async operations', async () => {
      let resolvePromise: () => void;
      const promise = new Promise<void>(resolve => {
        resolvePromise = resolve;
      });
      
      // Mock getItem to return a promise
      mockLocalStorage.getItem.mockImplementation(() => {
        promise.then(() => {});
        return JSON.stringify('test');
      });
      
      const { result } = renderHook(() => useLocalStorage('test-key', 'initial'));
      
      expect(result.current[2]).toBe(true);
      
      await act(async () => {
        resolvePromise!();
        await new Promise(resolve => setTimeout(resolve, 0));
      });
      
      expect(result.current[2]).toBe(false);
    });
  });
});

describe('useTodosStorage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockLocalStorage.getItem.mockReturnValue(null);
  });

  it('parses dates correctly when loading todos', async () => {
    const mockTodos = [
      {
        id: '1',
        text: 'Test todo',
        completed: false,
        createdAt: '2023-01-01T10:00:00Z',
        dueDate: '2023-12-25T00:00:00Z',
        priority: 'medium',
        categories: [],
        order: 0,
      }
    ];
    
    mockLocalStorage.getItem.mockReturnValue(JSON.stringify(mockTodos));
    
    const { result } = renderHook(() => useTodosStorage());
    
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });
    
    const [todos] = result.current;
    expect(todos[0].createdAt).toBeInstanceOf(Date);
    expect(todos[0].dueDate).toBeInstanceOf(Date);
  });

  it('handles todos without due dates', async () => {
    const mockTodos = [
      {
        id: '1',
        text: 'Test todo',
        completed: false,
        createdAt: '2023-01-01T10:00:00Z',
        dueDate: null,
        priority: 'medium',
        categories: [],
        order: 0,
      }
    ];
    
    mockLocalStorage.getItem.mockReturnValue(JSON.stringify(mockTodos));
    
    const { result } = renderHook(() => useTodosStorage());
    
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });
    
    const [todos] = result.current;
    expect(todos[0].createdAt).toBeInstanceOf(Date);
    expect(todos[0].dueDate).toBeUndefined();
  });

  it('returns empty array when no todos stored', async () => {
    mockLocalStorage.getItem.mockReturnValue(null);
    
    const { result } = renderHook(() => useTodosStorage());
    
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });
    
    const [todos] = result.current;
    expect(todos).toEqual([]);
  });

  it('preserves all todo properties', async () => {
    const mockTodos = [
      {
        id: '1',
        text: 'Test todo',
        completed: true,
        createdAt: '2023-01-01T10:00:00Z',
        dueDate: '2023-12-25T00:00:00Z',
        priority: 'high',
        categories: ['work', 'urgent'],
        order: 5,
      }
    ];
    
    mockLocalStorage.getItem.mockReturnValue(JSON.stringify(mockTodos));
    
    const { result } = renderHook(() => useTodosStorage());
    
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });
    
    const [todos] = result.current;
    const todo = todos[0];
    
    expect(todo.id).toBe('1');
    expect(todo.text).toBe('Test todo');
    expect(todo.completed).toBe(true);
    expect(todo.priority).toBe('high');
    expect(todo.categories).toEqual(['work', 'urgent']);
    expect(todo.order).toBe(5);
  });
});
