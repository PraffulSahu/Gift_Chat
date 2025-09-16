import React from 'react';

const SenderChat = ({ text, timestamp }) => {
  return (
    <div>
      {/* Chat Messages Container */}
      <div className="flex-1 p-2 space-y-3">
        {/* User Message */}
        <div className="flex justify-start">
          <div style={{ backgroundColor: "#ffffff" }} className="rounded-2xl rounded-bl-md px-5 py-4 max-w-xl animate-[fadeInUp_250ms_ease-out]">
            <p className="text-gray-900 text-base leading-relaxed">
              {text}
            </p>
          </div>
        </div>
        {/* Timestamp */}
        <div className="flex justify-start">
          <span className="text-gray-400 text-sm ml-2">{timestamp}</span>
        </div>
      </div>
    </div>
  );
};

export default SenderChat;