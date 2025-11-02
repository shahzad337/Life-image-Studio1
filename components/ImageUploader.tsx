import React, { useState, useCallback, ChangeEvent } from 'react';
import { StockImage } from '../types';

// FIX: Use a discriminated union for props to enforce a stricter `onImageSelect` type when `stockImages` is not provided.
type ImageUploaderProps = {
  title: string;
} & (
  | {
      onImageSelect: (file: File) => void;
      stockImages?: undefined;
    }
  | {
      onImageSelect: (file: File | string) => void;
      stockImages: StockImage[];
    }
);

const UploadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </svg>
);

export const ImageUploader: React.FC<ImageUploaderProps> = ({ title, onImageSelect, stockImages }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'upload' | 'stock'>(stockImages ? 'stock' : 'upload');

  const handleFileChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
        onImageSelect(file);
      };
      reader.readAsDataURL(file);
    }
  }, [onImageSelect]);

  const handleStockImageSelect = useCallback((image: StockImage) => {
    setPreview(image.url);
    // FIX: Add type guard to satisfy TypeScript for the discriminated union prop.
    if (stockImages) {
        onImageSelect(image.url);
    }
  }, [onImageSelect, stockImages]);

  const inputId = `file-upload-${title.replace(/\s+/g, '-')}`;

  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-lg font-semibold text-gray-300">{title}</h3>
      {stockImages && (
        <div className="flex bg-gray-800/50 rounded-lg p-1 border border-gray-700">
          <button onClick={() => setActiveTab('stock')} className={`flex-1 py-1 rounded-md text-sm transition ${activeTab === 'stock' ? 'bg-blue-600' : 'hover:bg-gray-700'}`}>Stock</button>
          <button onClick={() => setActiveTab('upload')} className={`flex-1 py-1 rounded-md text-sm transition ${activeTab === 'upload' ? 'bg-blue-600' : 'hover:bg-gray-700'}`}>Upload</button>
        </div>
      )}
      <div className="aspect-square w-full rounded-lg border-2 border-dashed border-gray-600 hover:border-cyan-400 transition-colors duration-300 bg-gray-900/50 flex items-center justify-center relative overflow-hidden">
        {preview ? (
          <img src={preview} alt="Preview" className="w-full h-full object-cover" />
        ) : (
          activeTab === 'upload' && (
            <div className="text-center text-gray-500">
                <UploadIcon />
                <p className="mt-2 text-sm">Click to upload</p>
            </div>
          )
        )}
        {activeTab === 'upload' ? (
          <input
            id={inputId}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        ) : null }

        {activeTab === 'stock' && !preview && (
           <p className="text-gray-500 text-sm">Select a model below</p>
        )}
      </div>

      {stockImages && activeTab === 'stock' && (
        <div className="grid grid-cols-4 gap-2 mt-2">
          {stockImages.map(img => (
            <button key={img.id} onClick={() => handleStockImageSelect(img)} className={`rounded-md overflow-hidden border-2 transition ${preview === img.url ? 'border-cyan-400' : 'border-transparent hover:border-cyan-500/50'}`}>
              <img src={img.url} alt={img.alt} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};