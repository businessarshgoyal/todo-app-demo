import React from 'react';
import { TodoFilter } from '../types/todo';

interface EmptyStateProps {
  filter: TodoFilter;
  hasSearchFilters: boolean;
  onClearFilters: () => void;
}

const EmptyState: React.FC<EmptyStateProps> = ({ filter, hasSearchFilters, onClearFilters }) => {
  const getEmptyStateContent = () => {
    if (hasSearchFilters) {
      return {
        icon: '🔍',
        title: 'No todos match your search',
        description: 'Try adjusting your search criteria or clear the filters to see all todos.',
        action: (
          <button
            onClick={onClearFilters}
            className="inline-flex items-center px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
          >
            Clear Filters
          </button>
        )
      };
    }

    switch (filter) {
      case 'completed':
        return {
          icon: '✅',
          title: 'No completed todos yet',
          description: 'Complete some todos to see them here. Check off items as you finish them!',
          tips: [
            'Click the checkbox next to any todo to mark it complete',
            'Completed todos will appear here for your reference',
            'You can always uncheck items to move them back to active'
          ]
        };
      
      case 'active':
        return {
          icon: '📝',
          title: 'No active todos',
          description: 'All your todos are complete! Time to add some new ones or take a well-deserved break.',
          tips: [
            'Add new todos using the form above',
            'Set priorities and due dates to stay organized',
            'Use categories to group related tasks'
          ]
        };
      
      default:
        return {
          icon: '🚀',
          title: 'Welcome to your Todo App!',
          description: 'Get started by adding your first todo above. Here are some tips to help you stay organized:',
          tips: [
            '📝 Add todos with the form above - just type and hit Enter!',
            '🎯 Set priorities (High, Medium, Low) to focus on what matters',
            '📅 Add due dates to keep track of deadlines',
            '🏷️ Use categories to organize related tasks',
            '🔍 Search and filter to find specific todos quickly',
            '✏️ Double-click any todo to edit it inline',
            '🎯 Drag and drop to reorder your todos',
            '🌙 Toggle dark mode with the button in the top right'
          ]
        };
    }
  };

  const content = getEmptyStateContent();

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="text-6xl mb-6 animate-bounce">
        {content.icon}
      </div>
      
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
        {content.title}
      </h3>
      
      <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md leading-relaxed">
        {content.description}
      </p>

      {content.action && (
        <div className="mb-8">
          {content.action}
        </div>
      )}

      {content.tips && (
        <div className="max-w-2xl">
          <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4">
            💡 Pro Tips:
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-left">
            {content.tips.map((tip, index) => (
              <div
                key={index}
                className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
              >
                <div className="flex-shrink-0 w-6 h-6 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                  {tip}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-12 text-xs text-gray-500 dark:text-gray-500">
        <p>Built with React, TypeScript, and Tailwind CSS</p>
      </div>
    </div>
  );
};

export default EmptyState;
