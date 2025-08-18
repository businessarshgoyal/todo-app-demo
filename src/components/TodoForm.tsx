import React, { useState } from 'react';
import { Priority } from '../types/todo';

interface TodoFormProps {
  onAdd: (text: string, priority: Priority, dueDate?: Date, categories?: string[]) => void;
  availableCategories: string[];
}

const TodoForm: React.FC<TodoFormProps> = ({ onAdd, availableCategories }) => {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [dueDate, setDueDate] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [newCategory, setNewCategory] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      const dueDateObj = dueDate ? new Date(dueDate) : undefined;
      onAdd(text.trim(), priority, dueDateObj, selectedCategories);
      
      // Reset form
      setText('');
      setPriority('medium');
      setDueDate('');
      setSelectedCategories([]);
      setNewCategory('');
      setShowAdvanced(false);
    }
  };

  const getCategoryColor = (category: string) => {
    // Simple hash function to generate consistent colors
    let hash = 0;
    for (let i = 0; i < category.length; i++) {
      hash = category.charCodeAt(i) + ((hash << 5) - hash);
    }
    const colors = [
      'bg-blue-100 text-blue-800',
      'bg-purple-100 text-purple-800',
      'bg-pink-100 text-pink-800',
      'bg-indigo-100 text-indigo-800',
      'bg-teal-100 text-teal-800',
      'bg-orange-100 text-orange-800',
    ];
    return colors[Math.abs(hash) % colors.length];
  };

  const addCategory = () => {
    if (newCategory.trim() && !selectedCategories.includes(newCategory.trim())) {
      setSelectedCategories([...selectedCategories, newCategory.trim()]);
      setNewCategory('');
    }
  };

  const removeCategory = (categoryToRemove: string) => {
    setSelectedCategories(selectedCategories.filter(cat => cat !== categoryToRemove));
  };

  const addExistingCategory = (category: string) => {
    if (!selectedCategories.includes(category)) {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const getPriorityColor = (priorityLevel: Priority) => {
    switch (priorityLevel) {
      case 'high':
        return 'border-red-500 bg-red-50';
      case 'medium':
        return 'border-yellow-500 bg-yellow-50';
      case 'low':
        return 'border-green-500 bg-green-50';
      default:
        return 'border-gray-300 bg-white';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 transition-colors duration-200">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Main Input */}
        <div>
          <label htmlFor="todo-text" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            What needs to be done?
          </label>
          <input
            id="todo-text"
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter a new todo..."
            className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 ${getPriorityColor(priority)}`}
            required
          />
        </div>

        {/* Quick Priority Buttons */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Priority
          </label>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPriority('low')}
              className={`px-4 py-2 rounded-md border-2 transition-all duration-200 transform hover:scale-105 ${
                priority === 'low'
                  ? 'border-green-500 bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-300'
                  : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'
              }`}
            >
              🟢 Low
            </button>
            <button
              type="button"
              onClick={() => setPriority('medium')}
              className={`px-4 py-2 rounded-md border-2 transition-all duration-200 transform hover:scale-105 ${
                priority === 'medium'
                  ? 'border-yellow-500 bg-yellow-100 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-300'
                  : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'
              }`}
            >
              🟡 Medium
            </button>
            <button
              type="button"
              onClick={() => setPriority('high')}
              className={`px-4 py-2 rounded-md border-2 transition-all duration-200 transform hover:scale-105 ${
                priority === 'high'
                  ? 'border-red-500 bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-300'
                  : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'
              }`}
            >
              🔴 High
            </button>
          </div>
        </div>

        {/* Advanced Options Toggle */}
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm font-medium transition-colors duration-200"
        >
          {showAdvanced ? '▼ Hide Advanced Options' : '▶ Show Advanced Options'}
        </button>

        {/* Advanced Options */}
        {showAdvanced && (
          <div className="space-y-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg animate-slideDown">
            {/* Due Date */}
            <div>
              <label htmlFor="due-date" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Due Date (Optional)
              </label>
              <input
                id="due-date"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent transition-colors duration-200"
              />
            </div>

            {/* Categories */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Categories
              </label>
              
              {/* Add New Category */}
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addCategory())}
                  placeholder="Add new category..."
                  className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="button"
                  onClick={addCategory}
                  className="px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  Add
                </button>
              </div>

              {/* Existing Categories */}
              {availableCategories.length > 0 && (
                <div className="mb-3">
                  <p className="text-xs text-gray-600 mb-2">Quick add from existing:</p>
                  <div className="flex flex-wrap gap-1">
                    {availableCategories
                      .filter(cat => !selectedCategories.includes(cat))
                      .map(category => (
                        <button
                          key={category}
                          type="button"
                          onClick={() => addExistingCategory(category)}
                          className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors"
                        >
                          + {category}
                        </button>
                      ))}
                  </div>
                </div>
              )}

              {/* Selected Categories */}
              {selectedCategories.length > 0 && (
                <div>
                  <p className="text-xs text-gray-600 mb-2">Selected categories:</p>
                  <div className="flex flex-wrap gap-1">
                    {selectedCategories.map(category => (
                      <span
                        key={category}
                        className={`inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full ${getCategoryColor(category)}`}
                      >
                        {category}
                        <button
                          type="button"
                          onClick={() => removeCategory(category)}
                          className="hover:bg-black hover:bg-opacity-10 rounded-full w-4 h-4 flex items-center justify-center"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!text.trim()}
          className="w-full px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Add Todo
        </button>
      </form>

      {/* Form Preview */}
      {text.trim() && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg border-l-4 border-blue-500">
          <p className="text-sm text-gray-600 mb-2">Preview:</p>
          <div className="flex items-center gap-2 text-sm">
            <span className={`w-3 h-3 rounded-full ${
              priority === 'high' ? 'bg-red-500' :
              priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
            }`}></span>
            <span className="font-medium">{text}</span>
            {dueDate && (
              <span className="text-gray-500">
                • Due: {new Date(dueDate).toLocaleDateString()}
              </span>
            )}
            {selectedCategories.length > 0 && (
              <span className="text-gray-500">
                • Categories: {selectedCategories.join(', ')}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TodoForm;
