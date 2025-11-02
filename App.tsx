
import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { PromptInput } from './components/PromptInput';
import { StylePresets } from './components/StylePresets';
import { OutputDisplay } from './components/OutputDisplay';
import { ParticleBackground } from './components/ParticleBackground';
import { generateProductShoot } from './services/geminiService';
import { AspectRatio, StylePreset } from './types';
import { STOCK_MODEL_IMAGES } from './constants';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ApiKeyInput } from './components/ApiKeyInput';

const App: React.FC = () => {
  const [apiKey, setApiKey] = useState<string>(() => localStorage.getItem('gemini-api-key') || '');
  const [modelImage, setModelImage] = useState<File | string | null>(null);
  const [productImage, setProductImage] = useState<File | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [style, setStyle] = useState<StylePreset>(StylePreset.Studio);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(AspectRatio.Square);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  const handleApiKeyChange = (key: string) => {
    setApiKey(key);
    localStorage.setItem('gemini-api-key', key);
  };

  const handleGenerateClick = useCallback(async () => {
    if (!apiKey) {
      setError('Please provide your Google Gemini API key.');
      return;
    }
    if (!modelImage || !productImage) {
      setError('Please upload both a model and a product image.');
      return;
    }
    if (!prompt.trim()) {
      setError('Please provide a creative prompt.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const result = await generateProductShoot(modelImage, productImage, prompt, style, aspectRatio, apiKey);
      setGeneratedImage(result);
    } catch (err) {
      console.error(err);
      if (err instanceof Error) {
        setError(`Failed to generate image: ${err.message}. Please check the console for details.`);
      } else {
        setError('An unknown error occurred while generating the image.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [apiKey, modelImage, productImage, prompt, style, aspectRatio]);

  const canGenerate = apiKey && modelImage && productImage && prompt.trim() && !isLoading;

  return (
    <div className="relative min-h-screen bg-black text-white font-sans overflow-x-hidden">
      <ParticleBackground />
      <div className="relative z-10 container mx-auto px-4 py-8">
        <Header />

        <main className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="flex flex-col gap-8 p-6 bg-black bg-opacity-30 backdrop-blur-sm rounded-2xl border border-blue-500/20 shadow-lg shadow-blue-500/10">
            <ApiKeyInput apiKey={apiKey} onApiKeyChange={handleApiKeyChange} />
            
            <h2 className="text-2xl font-bold text-center text-gray-200 tracking-wider">1. Upload Your Assets</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ImageUploader title="Model Photo" onImageSelect={setModelImage} stockImages={STOCK_MODEL_IMAGES} />
              <ImageUploader title="Product Photo" onImageSelect={setProductImage} />
            </div>

            <h2 className="text-2xl font-bold text-center text-gray-200 tracking-wider mt-4">2. Define Your Vision</h2>
            <PromptInput value={prompt} onChange={setPrompt} />
            <StylePresets
              selectedStyle={style}
              onStyleChange={setStyle}
              selectedAspectRatio={aspectRatio}
              onAspectRatioChange={setAspectRatio}
            />

            <button
              onClick={handleGenerateClick}
              disabled={!canGenerate}
              className={`w-full py-4 text-lg font-bold rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105
                ${canGenerate
                  ? 'bg-gradient-to-r from-cyan-400 to-blue-600 hover:shadow-lg hover:shadow-cyan-400/50 text-white'
                  : 'bg-gray-700 cursor-not-allowed text-gray-400'
                }`}
            >
              {isLoading ? 'Generating...' : '✨ Generate Photoshoot'}
            </button>
            {error && <p className="text-red-400 text-center mt-2">{error}</p>}
          </div>

          <div className="flex flex-col gap-8 p-6 bg-black bg-opacity-30 backdrop-blur-sm rounded-2xl border border-purple-500/20 shadow-lg shadow-purple-500/10 sticky top-8">
            <h2 className="text-2xl font-bold text-center text-gray-200 tracking-wider">3. The Result</h2>
            {isLoading ? (
              <div className="flex flex-col items-center justify-center h-96">
                <LoadingSpinner />
                <p className="mt-4 text-lg text-gray-300">AI is crafting your vision...</p>
              </div>
            ) : (
              <OutputDisplay
                originalImage={productImage}
                generatedImage={generatedImage}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
