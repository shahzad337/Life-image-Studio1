
import React from 'react';
import { StylePreset, AspectRatio } from '../types';

interface StylePresetsProps {
  selectedStyle: StylePreset;
  onStyleChange: (style: StylePreset) => void;
  selectedAspectRatio: AspectRatio;
  onAspectRatioChange: (ratio: AspectRatio) => void;
}

export const StylePresets: React.FC<StylePresetsProps> = ({
  selectedStyle,
  onStyleChange,
  selectedAspectRatio,
  onAspectRatioChange,
}) => {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-300 mb-3">Style Preset</h3>
        <div className="grid grid-cols-2 gap-3">
          {Object.values(StylePreset).map((style) => (
            <button
              key={style}
              onClick={() => onStyleChange(style)}
              className={`p-3 text-sm rounded-md transition-all duration-300 border-2 ${
                selectedStyle === style
                  ? 'bg-blue-600 border-cyan-400 text-white shadow-[0_0_10px_rgba(0,220,255,0.4)]'
                  : 'bg-gray-800 border-gray-700 hover:bg-gray-700 hover:border-gray-500 text-gray-300'
              }`}
            >
              {style}
            </button>
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold text-gray-300 mb-3">Image Size</h3>
        <select
          value={selectedAspectRatio}
          onChange={(e) => onAspectRatioChange(e.target.value as AspectRatio)}
          className="w-full p-3 rounded-lg bg-gray-900/80 border-2 border-gray-700 focus:border-purple-400 focus:ring-4 focus:ring-purple-400/20 text-gray-200 focus:outline-none"
        >
          {Object.values(AspectRatio).map((ratio) => (
            <option key={ratio} value={ratio}>
              {ratio}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
