import React, { useEffect, useState, useRef } from 'react';
import { Route } from '../../types';
import { ArrowPathIcon, SparklesIcon } from '@heroicons/react/24/outline';

interface GeneratingProps {
  navigate: (route: Route) => void;
  recordingData: {audioBase64: string, mimeType: string, prompt: string, duration: number} | null;
  setGeneratedStory: (data: {title: string, transcript: string} | null) => void;
}

export default function GeneratingStory({ navigate, recordingData, setGeneratedStory }: GeneratingProps) {
  const [error, setError] = useState<string | null>(null);
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (!recordingData) {
      navigate('record');
      return;
    }

    if (fetchedRef.current) return;
    fetchedRef.current = true;

    async function generate() {
      try {
        const response = await fetch('/api/story/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            audioBase64: recordingData?.audioBase64,
            mimeType: recordingData?.mimeType,
            promptQuestion: recordingData?.prompt
          }),
        });

        if (!response.ok) {
          throw new Error('Failed to generate story');
        }

        const data = await response.json();
        if (data.title && data.transcript) {
           setGeneratedStory({ title: data.title, transcript: data.transcript });
           navigate('story_preview');
        } else {
           throw new Error('Invalid response structure');
        }
      } catch (err: any) {
        console.error(err);
        setError(err.message || 'Generation failed');
      }
    }

    generate();
  }, [navigate, recordingData, setGeneratedStory]);

  if (error) {
    return (
      <div className="p-8 h-full flex flex-col items-center justify-center text-center">
        <h2 className="text-xl text-red-500 mb-4">{error}</h2>
        <button onClick={() => navigate('record')} className="bg-[#2D2824] text-white px-6 py-2 rounded-full">
           Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="p-8 h-full flex flex-col items-center justify-center text-center animate-in fade-in duration-700 my-auto w-full max-w-4xl mx-auto" role="status" aria-label="Generating Story">
      <div className="relative flex items-center justify-center w-32 h-32 mb-8">
        <ArrowPathIcon className="text-[#B85942] animate-spin opacity-50 absolute w-12 h-12" aria-hidden="true" />
        <SparklesIcon className="text-[#B85942] animate-pulse relative z-10 w-6 h-6" aria-hidden="true" />
      </div>
      <h2 className="font-serif text-3xl md:text-4xl font-medium text-[#2D2824] mb-4">
        Weaving your memory...
      </h2>
      <p className="text-[#827A71] text-base md:text-lg max-w-sm mx-auto">
        Transcribing your recording and forming a beautiful new chapter for the archive.
      </p>
    </div>
  );
}
