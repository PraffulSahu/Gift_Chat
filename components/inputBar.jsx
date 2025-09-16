import React, { useState } from 'react';
import { Sparkles, Paperclip, Gift } from 'lucide-react';

const GiftFinderChatInput = (
  { inputText, setInputText, handleSendMessage, handleKeyPress }
) => {

  return (
    <div className="fixed bottom-5 left-33 w-full z-20 bg-transparent" style={{
      background: "radial-gradient(circle, #dbeafe 1px, transparent 1px), radial-gradient(circle, #dbeafe 1px, transparent 1px)",
      backgroundSize: "20px 20px",
      backgroundPosition: "0 0, 10px 10px"
    }}>
      <div className="max-w-lg mx-auto p-2">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden animate-[fadeInUp_180ms_ease-out]">
          {/* Chat input area */}
          <div className="relative">
            <div className="flex items-center p-2 gap-1.5">
              {/* Sparkles icon */}
              <div className="flex-shrink-0 self-center">
                <Sparkles className="w-4 h-4 text-blue-500" />
              </div>
              
              {/* Input field */}
              <div className="flex-1 flex items-center">
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Who are you looking to find a gift for today?"
                  className="w-full resize-none border-none outline-none text-gray-900 placeholder-gray-500 text-sm leading-normal min-h-[32px] max-h-24 overflow-y-auto bg-transparent py-1.5"
                  rows={1}
                  style={{ 
                    resize: 'none'
                  }}
                  onInput={(e) => {
                    e.target.style.height = 'auto';
                    e.target.style.height = Math.min(e.target.scrollHeight, 96) + 'px';
                  }}
                />
              </div>
              
              {/* Send button */}
              <div className="flex-shrink-0 self-center">
                <button
                  onClick={handleSendMessage}
                  disabled={!inputText.trim()}
                  className="bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 disabled:cursor-not-allowed text-white px-2.5 py-1.5 rounded-md font-medium transition-colors duration-200 flex items-center gap-1 text-xs h-8"
                >
                  <Gift className="w-3.5 h-3.5" />
                  Start Gifting
                </button>
              </div>
            </div>
            
            {/* Bottom toolbar */}
            <div className="px-2 pb-2">
              <button
                className="flex items-center gap-1 text-gray-600 hover:text-gray-800 hover:bg-gray-100 transition-colors duration-200 px-2.5 py-1.5 rounded-full border border-gray-200 bg-gray-50"
              >
                <Paperclip className="w-3.5 h-3.5" />
                <span className="text-xs font-medium">Attach File</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GiftFinderChatInput;