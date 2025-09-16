import React from 'react';

const UserChat = ({ text, timestamp }) => {
  return (
    <div>
      {/* Chat Messages Container */}
      <div className="flex-1 p-6 space-y-4">
        

        {/* User Message */}
        <div className="space-y-2">
          <div className="flex justify-end">
            <div className="bg-blue-500 rounded-2xl rounded-br-md px-5 py-4 max-w-xl animate-[fadeInUp_220ms_ease-out]">
              <p className="text-white text-base leading-relaxed">
                {text}
              </p>
            </div>
          </div>
          
          {/* User Timestamp */}
          <div className="flex justify-end">
            <span className="text-gray-400 text-sm mr-2">{timestamp}</span>
          </div>
        </div>
        
      </div>
      
      
    </div>
  );
};

export default UserChat;