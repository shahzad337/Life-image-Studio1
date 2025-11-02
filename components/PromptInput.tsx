
import React from 'react';

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
}

export const PromptInput: React.FC<PromptInputProps> = ({ value, onChange }) => {
  return (
    <div className="w-full">
       <h3 className="text-lg font-semibold text-gray-300 mb-3">Creative Prompt</h3>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="e.g., A model holding the product in a futuristic city at night..."
        className="w-full h-24 p-4 rounded-lg bg-gray-900/80 border-2 border-gray-700 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/20 text-gray-200 placeholder-gray-500 transition-all duration-300 ease-in-out resize-none focus:outline-none shadow-[0_0_15px_rgba(0,180,255,0.2)] focus:shadow-[0_0_25px_rgba(0,220,255,0.4)]"
      />
    </div>
  );
};
