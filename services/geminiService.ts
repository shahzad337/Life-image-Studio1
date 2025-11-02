
import { GoogleGenAI, Modality, Part } from "@google/genai";
import { AspectRatio, StylePreset } from '../types';

const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            if (typeof reader.result === 'string') {
                resolve(reader.result.split(',')[1]);
            } else {
                reject(new Error('Failed to convert file to base64'));
            }
        };
        reader.onerror = error => reject(error);
    });
};

const urlToMimeType = async (url: string): Promise<string> => {
    const response = await fetch(url);
    const blob = await response.blob();
    return blob.type;
};

const urlToBase64 = async (url: string): Promise<string> => {
    const response = await fetch(url);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(blob);
        reader.onloadend = () => {
            if (typeof reader.result === 'string') {
                resolve(reader.result.split(',')[1]);
            } else {
                reject(new Error('Failed to convert URL content to base64'));
            }
        };
        reader.onerror = reject;
    });
};

export const generateProductShoot = async (
    modelImage: File | string,
    productImage: File,
    prompt: string,
    style: StylePreset,
    aspectRatio: AspectRatio,
    apiKey: string
): Promise<string> => {
    if (!apiKey) {
        throw new Error("API Key is missing. Please set it in the application.");
    }

    const ai = new GoogleGenAI({ apiKey });

    const productMimeType = productImage.type;
    const productBase64 = await fileToBase64(productImage);

    let modelMimeType: string;
    let modelBase64: string;

    if (typeof modelImage === 'string') { // It's a URL
        modelMimeType = await urlToMimeType(modelImage);
        modelBase64 = await urlToBase64(modelImage);
    } else { // It's a File
        modelMimeType = modelImage.type;
        modelBase64 = await fileToBase64(modelImage);
    }

    const modelImagePart: Part = {
        inlineData: { data: modelBase64, mimeType: modelMimeType },
    };

    const productImagePart: Part = {
        inlineData: { data: productBase64, mimeType: productMimeType },
    };

    const textPromptPart: Part = {
        text: `
        As an expert AI photoshoot director, your task is to composite a product into a model's photo.
        You are given two images: the first is the model, and the second is the product.
        
        Creative brief: "${prompt}"
        
        Your goal is to seamlessly and realistically integrate the product into the model's setting (e.g., in their hand, on a table nearby, worn by them), following the creative brief precisely.
        
        Key requirements for the final image:
        1.  **Style:** The image must have a "${style}" aesthetic.
        2.  **Realism:** Ensure lighting, shadows, reflections, and perspective on the product match the model's environment perfectly.
        3.  **Composition:** The product should be naturally placed and be the focal point without looking artificial.
        4.  **Aspect Ratio:** The final output image must have an aspect ratio of ${aspectRatio}.
        
        Generate a single, high-resolution, photorealistic image based on these instructions.
        `,
    };

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [modelImagePart, productImagePart, textPromptPart],
        },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });

    for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
            const base64ImageBytes: string = part.inlineData.data;
            return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
        }
    }
    
    throw new Error('No image was generated in the response.');
};
