import React from 'react';
import { TodoFilter as FilterType } from '../types';

interface TodoFilterProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  todoCount: number;
  completedCount: number;
  onClearCompleted: () => void;
}

export const TodoFilter: React.FC<TodoFilterProps> = ({
  currentFilter,
  onFilterChange,
  todoCount,
  completedCount,
  onClearCompleted,
}) => {
  const activeCount = todoCount - completedCount;

  return (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4 bg-gray-50 rounded-lg">
      <span className="text-sm text-gray-600">
        {activeCount} {activeCount === 1 ? 'item' : 'items'} left
      </span>
      
      <div className="flex gap-1">
        {(['all', 'active', 'completed'] as FilterType[]).map(filter => (
          <button
            key={filter}
            onClick={() => onFilterChange(filter)}
            className={`px-3 py-1 text-sm rounded capitalize transition-colors ${
              currentFilter === filter
                ? 'bg-blue-500 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {completedCount > 0 && (
        <button
          onClick={onClearCompleted}
          className="text-sm text-red-600 hover:text-red-800 transition-colors"
        >
          Clear completed
        </button>
      )}
    </div>
  );
};
