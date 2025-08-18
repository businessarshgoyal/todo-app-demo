import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook for localStorage with error handling and type safety
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((val: T) => T)) => void, boolean, string | null] {
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load value from localStorage on mount
  useEffect(() => {
    const loadValue = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        const item = localStorage.getItem(key);
        if (item) {
          const parsed = JSON.parse(item);
          setStoredValue(parsed);
        }
      } catch (err) {
        console.error(`Error loading localStorage key "${key}":`, err);
        setError(err instanceof Error ? err.message : 'Failed to load data');
        setStoredValue(initialValue);
      } finally {
        setIsLoading(false);
      }
    };

    loadValue();
  }, [key, initialValue]);

  // Save value to localStorage
  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        setError(null);
        
        // Allow value to be a function so we have the same API as useState
        const valueToStore = value instanceof Function ? value(storedValue) : value;
        
        setStoredValue(valueToStore);
        localStorage.setItem(key, JSON.stringify(valueToStore));
      } catch (err) {
        console.error(`Error saving localStorage key "${key}":`, err);
        setError(err instanceof Error ? err.message : 'Failed to save data');
      }
    },
    [key, storedValue]
  );

  return [storedValue, setValue, isLoading, error];
}

/**
 * Hook specifically for todos with date parsing
 */
export function useTodosStorage() {
  const [todos, setTodos, isLoading, error] = useLocalStorage('todos-app-data', []);

  // Parse dates when loading todos
  const parsedTodos = todos.map((todo: any) => ({
    ...todo,
    createdAt: new Date(todo.createdAt),
    dueDate: todo.dueDate ? new Date(todo.dueDate) : undefined,
  }));

  return [parsedTodos, setTodos, isLoading, error] as const;
}
