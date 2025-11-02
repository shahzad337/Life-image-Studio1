
import React, { useState } from 'react';

interface ApiKeyInputProps {
  apiKey: string;
  onApiKeyChange: (key: string) => void;
}

export const ApiKeyInput: React.FC<ApiKeyInputProps> = ({ apiKey, onApiKeyChange }) => {
  const [isEditing, setIsEditing] = useState(!apiKey);
  const [localApiKey, setLocalApiKey] = useState(apiKey);

  const handleSave = () => {
    onApiKeyChange(localApiKey);
    setIsEditing(false);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  return (
    <div className="p-4 bg-yellow-900/20 border border-yellow-500/30 rounded-lg">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-semibold text-yellow-200">Gemini API Key</h3>
        {!isEditing && (
           <button
            onClick={handleEdit}
            className="text-yellow-400 hover:text-yellow-300 text-sm font-semibold"
          >
            Edit
          </button>
        )}
      </div>
      
      {isEditing ? (
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="password"
            value={localApiKey}
            onChange={(e) => setLocalApiKey(e.target.value)}
            placeholder="Enter your API Key"
            className="flex-grow p-2 rounded-md bg-gray-800 border border-gray-600 focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400/50 focus:outline-none text-white"
            aria-label="Gemini API Key Input"
          />
          <button
            onClick={handleSave}
            disabled={!localApiKey.trim()}
            className="px-4 py-2 bg-yellow-500 text-black font-bold rounded-md hover:bg-yellow-400 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed"
          >
            Save Key
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between">
          <p className="text-gray-300 font-mono tracking-wider">******************</p>
        </div>
      )}
       <p className="text-xs text-gray-500 mt-2">
        Your API key is stored only in your browser's local storage.
      </p>
    </div>
  );
};
