import React, { useState, useRef, useEffect } from 'react';
import { Todo, Priority } from '../types/todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onEdit: (id: string, updates: Partial<Todo>) => void;
  onDelete: (id: string) => void;
  onDragStart: (e: React.DragEvent, todoId: string) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, targetId: string) => void;
  availableCategories: string[];
}

const TodoItem: React.FC<TodoItemProps> = ({ 
  todo, 
  onToggle, 
  onEdit, 
  onDelete, 
  onDragStart,
  onDragOver,
  onDrop,
  availableCategories
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editDueDate, setEditDueDate] = useState(
    todo.dueDate ? new Date(todo.dueDate).toISOString().split('T')[0] : ''
  );
  const [editPriority, setEditPriority] = useState<Priority>(todo.priority);
  const [editCategories, setEditCategories] = useState<string[]>(todo.categories);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [newCategory, setNewCategory] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleDoubleClick = () => {
    setIsEditing(true);
    setEditText(todo.text);
    setEditDueDate(todo.dueDate ? new Date(todo.dueDate).toISOString().split('T')[0] : '');
    setEditPriority(todo.priority);
    setEditCategories([...todo.categories]);
  };

  const handleSave = () => {
    if (editText.trim()) {
      const updates: Partial<Todo> = {
        text: editText.trim(),
        priority: editPriority,
        categories: editCategories,
        dueDate: editDueDate ? new Date(editDueDate) : undefined,
      };
      onEdit(todo.id, updates);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setEditDueDate(todo.dueDate ? new Date(todo.dueDate).toISOString().split('T')[0] : '');
    setEditPriority(todo.priority);
    setEditCategories([...todo.categories]);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  const handleDeleteClick = () => {
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    onDelete(todo.id);
    setShowDeleteConfirm(false);
  };

  const cancelDelete = () => {
    setShowDeleteConfirm(false);
  };

  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-500';
      case 'medium':
        return 'bg-yellow-500';
      case 'low':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getPriorityLabel = (priority: Priority) => {
    return priority.charAt(0).toUpperCase() + priority.slice(1);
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
    if (newCategory.trim() && !editCategories.includes(newCategory.trim())) {
      setEditCategories([...editCategories, newCategory.trim()]);
      setNewCategory('');
    }
  };

  const removeCategory = (categoryToRemove: string) => {
    setEditCategories(editCategories.filter(cat => cat !== categoryToRemove));
  };

  const addExistingCategory = (category: string) => {
    if (!editCategories.includes(category)) {
      setEditCategories([...editCategories, category]);
    }
  };

  const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed;
  const isDueSoon = todo.dueDate && 
    new Date(todo.dueDate) > new Date() && 
    new Date(todo.dueDate).getTime() - new Date().getTime() < 24 * 60 * 60 * 1000;

  return (
    <div 
      className={`flex flex-col gap-3 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border transition-all duration-300 hover:shadow-md hover:scale-[1.01] transform ${
        isOverdue ? 'border-red-300 dark:border-red-600 bg-red-50 dark:bg-red-900/20' : 
        isDueSoon ? 'border-yellow-300 dark:border-yellow-600 bg-yellow-50 dark:bg-yellow-900/20' : 
        'border-gray-200 dark:border-gray-700'
      } ${todo.completed ? 'opacity-75' : ''}`}
      draggable
      onDragStart={(e) => onDragStart(e, todo.id)}
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, todo.id)}
    >
      {/* Main Row */}
      <div className="flex items-center gap-3">
        {/* Drag Handle */}
        <div className="cursor-move text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-200">
          ⋮⋮
        </div>

        {/* Completion Checkbox */}
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="w-5 h-5 text-blue-600 dark:text-blue-500 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500 dark:focus:ring-blue-400 focus:ring-2 transition-colors duration-200"
        />

        {/* Priority Indicator */}
        <div className="flex flex-col items-center gap-1">
          <div
            className={`w-3 h-3 rounded-full ${getPriorityColor(todo.priority)}`}
            title={`Priority: ${getPriorityLabel(todo.priority)}`}
          />
          <span className="text-xs text-gray-500 font-medium">
            {getPriorityLabel(todo.priority)}
          </span>
        </div>

        {/* Todo Text / Edit Input */}
        <div className="flex-1">
          {isEditing ? (
            <div className="space-y-3">
              <input
                ref={inputRef}
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent transition-colors duration-200"
                placeholder="Todo text..."
              />
              
              {/* Due Date Input */}
              <input
                type="date"
                value={editDueDate}
                onChange={(e) => setEditDueDate(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-colors duration-200"
              />

              {/* Priority Selector */}
              <select
                value={editPriority}
                onChange={(e) => setEditPriority(e.target.value as Priority)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-colors duration-200"
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>

              {/* Category Management */}
              <div className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addCategory()}
                    placeholder="Add new category..."
                    className="flex-1 px-3 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    onClick={addCategory}
                    className="px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700"
                  >
                    Add
                  </button>
                </div>

                {/* Existing Categories */}
                {availableCategories.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {availableCategories
                      .filter(cat => !editCategories.includes(cat))
                      .map(category => (
                        <button
                          key={category}
                          onClick={() => addExistingCategory(category)}
                          className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200"
                        >
                          + {category}
                        </button>
                      ))}
                  </div>
                )}

                {/* Selected Categories */}
                <div className="flex flex-wrap gap-1">
                  {editCategories.map(category => (
                    <span
                      key={category}
                      className={`inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full ${getCategoryColor(category)}`}
                    >
                      {category}
                      <button
                        onClick={() => removeCategory(category)}
                        className="hover:bg-black hover:bg-opacity-10 rounded-full w-4 h-4 flex items-center justify-center"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleSave}
                  className="px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  Save
                </button>
                <button
                  onClick={handleCancel}
                  className="px-3 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div
              onDoubleClick={handleDoubleClick}
              className={`cursor-pointer p-2 rounded transition-all duration-200 ${
                todo.completed
                  ? 'text-gray-500 dark:text-gray-400 line-through'
                  : 'text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
              title="Double-click to edit"
            >
              {todo.text}
            </div>
          )}
        </div>

        {/* Due Date Display */}
        {todo.dueDate && !isEditing && (
          <div className={`text-xs px-2 py-1 rounded transition-colors duration-200 ${
            isOverdue ? 'bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-300' :
            isDueSoon ? 'bg-yellow-100 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-300' :
            'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
          }`}>
            {isOverdue ? 'Overdue: ' : isDueSoon ? 'Due: ' : 'Due: '}
            {new Date(todo.dueDate).toLocaleDateString()}
          </div>
        )}

        {/* Created At */}
        <div className="text-xs text-gray-400 dark:text-gray-500">
          {new Date(todo.createdAt).toLocaleDateString()}
        </div>

        {/* Delete Button / Confirmation */}
        <div className="flex gap-2">
          {showDeleteConfirm ? (
            <>
              <button
                onClick={confirmDelete}
                className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                Confirm
              </button>
              <button
                onClick={cancelDelete}
                className="px-3 py-1 bg-gray-600 text-white text-sm rounded hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              onClick={handleDeleteClick}
              className="px-3 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
              title="Delete todo"
            >
              Delete
            </button>
          )}
        </div>
      </div>

      {/* Categories Display */}
      {!isEditing && todo.categories.length > 0 && (
        <div className="flex flex-wrap gap-1 ml-12">
          {todo.categories.map(category => (
            <span
              key={category}
              className={`px-2 py-1 text-xs rounded-full ${getCategoryColor(category)}`}
            >
              {category}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default TodoItem;
