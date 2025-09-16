import React from 'react';
import { Plus, Star, Share, Minus, Moon, Sun } from 'lucide-react';

const DashboardNavbar = ({ onNewChat, darkMode, onToggleDarkMode }) => {
  return (
    <>
      <nav className="w-full bg-transparent px-6 py-3">
        <div className="flex items-center justify-between">
          {/* Left side - Dashboard */}
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 border border-gray-300 rounded-md grid grid-cols-2 gap-0.5 p-1">
              <div className="bg-gray-400 rounded-sm"></div>
              <div className="bg-gray-400 rounded-sm"></div>
              <div className="bg-gray-400 rounded-sm"></div>
              <div className="bg-gray-400 rounded-sm"></div>
            </div>
            <span className="text-lg font-medium text-gray-700">Dashboard</span>
          </div>

          {/* Right side - Action buttons */}
          <div className="flex items-center gap-3">
            <button onClick={onNewChat} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2 text-sm">
              <Plus className="w-4 h-4" />
              New Chat
            </button>
            <button onClick={onToggleDarkMode} className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200" aria-label="Toggle dark mode">
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            
            <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200">
              <Star className="w-5 h-5" />
            </button>
            
            <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200">
              <Share className="w-5 h-5" />
            </button>
            
            <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200">
              <Minus className="w-5 h-5" />
            </button>
          </div>
        </div>
        
      </nav>
      <div className="w-full h-px bg-gray-300" />
    </>
  );
};

export default DashboardNavbar;