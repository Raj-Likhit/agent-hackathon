import { useState, useCallback } from 'react';

export interface OllamaMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface OllamaResponse {
  model: string;
  created_at: string;
  message: OllamaMessage;
  done: boolean;
}

export const useOllama = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const chat = useCallback(async (messages: OllamaMessage[], model: string = 'gemma:2b') => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:11434/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          messages,
          stream: false,
        }),
      });

      if (!response.ok) {
        throw new Error(`Failed to connect to Ollama: ${response.statusText}`);
      }

      const data: OllamaResponse = await response.json();
      return data.message.content;
    } catch (err: any) {
      const msg = err.message || 'Unknown error occurred';
      setError(msg);
      console.error('Ollama Error:', err);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const analyzeAsset = useCallback(async (assetName: string, assetType: string, domain: string) => {
    const prompt = `You are a web strategy expert. A user just uploaded a file named "${assetName}" (Type: ${assetType}) for their "${domain}" business website. 
    Analyze where this asset should be placed on the website for maximum impact.
    Return a concise suggestion (max 2 sentences) including the section (Hero, Features, About, or Gallery).`;

    return chat([{ role: 'user', content: prompt }]);
  }, [chat]);

  return { chat, analyzeAsset, isLoading, error };
};
