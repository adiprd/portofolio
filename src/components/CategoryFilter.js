import React, { useState } from 'react';
import { Filter, ChevronDown, X } from 'lucide-react';

const CategoryFilter = ({ categories, selectedCategories, onCategoryToggle, onSelectAll, onClearAll }) => {
  const [isOpen, setIsOpen] = useState(false);
  const allSelected = selectedCategories.length === categories.length;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 bg-white px-4 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-all shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      >
        <Filter className="h-5 w-5 text-gray-600" />
        <span className="text-gray-700 font-medium">
          Categories {selectedCategories.length > 0 && `(${selectedCategories.length})`}
        </span>
        <ChevronDown className={`h-4 w-4 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 fade-in">
          <div className="p-4 border-b border-gray-200">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-semibold text-gray-700">Filter by Category</span>
              <div className="flex space-x-2">
                <button
                  onClick={onSelectAll}
                  className="text-xs text-blue-600 hover:text-blue-700 font-medium transition-colors"
                >
                  Select All
                </button>
                <button
                  onClick={onClearAll}
                  className="text-xs text-gray-600 hover:text-gray-700 font-medium transition-colors"
                >
                  Clear
                </button>
              </div>
            </div>
            
            <div className="max-h-60 overflow-y-auto custom-scrollbar space-y-2">
              {categories.map((category) => (
                <label
                  key={category}
                  className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(category)}
                      onChange={() => onCategoryToggle(category)}
                      className="custom-checkbox h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                  </div>
                  <span className="text-sm text-gray-700 flex-1">{category}</span>
                  <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">
                    {category}
                  </span>
                </label>
              ))}
            </div>
          </div>
          
          {selectedCategories.length > 0 && (
            <div className="p-3 bg-blue-50 border-t border-blue-200">
              <div className="flex flex-wrap gap-2">
                {selectedCategories.map((category) => (
                  <span
                    key={category}
                    className="inline-flex items-center space-x-1 bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-medium"
                  >
                    <span>{category}</span>
                    <button
                      onClick={() => onCategoryToggle(category)}
                      className="hover:text-blue-900 transition-colors"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Overlay to close dropdown when clicking outside */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default CategoryFilter;