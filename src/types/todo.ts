export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
  dueDate?: Date;
  priority: 'low' | 'medium' | 'high';
  categories: string[];
  order: number;
}

export type TodoFilter = 'all' | 'active' | 'completed';

export type Priority = 'low' | 'medium' | 'high';

export interface Category {
  id: string;
  name: string;
  color: string;
}

export interface SearchFilters {
  text: string;
  category: string;
  priority: Priority | '';
}
