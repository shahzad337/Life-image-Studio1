
import React, { useState, useEffect } from 'react';

interface OutputDisplayProps {
  originalImage: File | null;
  generatedImage: string | null;
}

const Placeholder: React.FC<{text: string}> = ({text}) => (
    <div className="aspect-square w-full bg-gray-900/50 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-700">
        <p className="text-gray-500">{text}</p>
    </div>
);

export const OutputDisplay: React.FC<OutputDisplayProps> = ({ originalImage, generatedImage }) => {
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);

  useEffect(() => {
    if (originalImage) {
      const url = URL.createObjectURL(originalImage);
      setOriginalImageUrl(url);
      return () => URL.revokeObjectURL(url);
    }
    setOriginalImageUrl(null)
  }, [originalImage]);

  const handleDownload = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = 'life-image-studio-pro-output.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h4 className="font-bold text-center mb-2 text-gray-400">Original Product</h4>
          {originalImageUrl ? (
            <img src={originalImageUrl} alt="Original Product" className="w-full h-auto object-contain rounded-lg" />
          ) : (
            <Placeholder text="Your product image"/>
          )}
        </div>
        <div>
          <h4 className="font-bold text-center mb-2 text-gray-400">AI Generated Photoshoot</h4>
          {generatedImage ? (
            <img src={generatedImage} alt="Generated Photoshoot" className="w-full h-auto object-contain rounded-lg" />
          ) : (
             <Placeholder text="Your result will appear here"/>
          )}
        </div>
      </div>
      {generatedImage && (
        <button
          onClick={handleDownload}
          className="w-full py-3 text-md font-bold rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 bg-gradient-to-r from-purple-500 to-pink-500 hover:shadow-lg hover:shadow-purple-500/50 text-white"
        >
          Download Image
        </button>
      )}
    </div>
  );
};
