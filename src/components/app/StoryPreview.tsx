import React, { useEffect, useState } from 'react';
import { Route } from '../../types';
import { ArrowPathIcon, CheckIcon } from '@heroicons/react/24/outline';
import { createStory } from '../../firebase/db';

interface StoryPreviewProps {
  navigate: (route: Route) => void;
  familyId?: string;
  generatedStory: {title: string, transcript: string} | null;
  recordingData: {audioBase64: string, mimeType: string, prompt: string, duration: number} | null;
  setGeneratedStory: (data: null) => void;
  setRecordingData: (data: null) => void;
}

export default function StoryPreview({ navigate, familyId, generatedStory, recordingData, setGeneratedStory, setRecordingData }: StoryPreviewProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  useEffect(() => {
    if (recordingData?.audioBase64 && recordingData?.mimeType) {
       try {
           const byteCharacters = atob(recordingData.audioBase64);
           const byteNumbers = new Array(byteCharacters.length);
           for (let i = 0; i < byteCharacters.length; i++) {
               byteNumbers[i] = byteCharacters.charCodeAt(i);
           }
           const byteArray = new Uint8Array(byteNumbers);
           const blob = new Blob([byteArray], {type: recordingData.mimeType});
           setAudioUrl(URL.createObjectURL(blob));
       } catch (e) {
           console.error("Failed to load audio playback", e);
       }
    }
  }, [recordingData]);

  const handleSave = async () => {
    if (!familyId || !generatedStory) return;
    setIsSaving(true);
    try {
      const transcript = generatedStory.transcript;
      await createStory(
        familyId,
        generatedStory.title,
        transcript,
        recordingData?.duration || 0
      );
      // Clean up state
      setGeneratedStory(null);
      setRecordingData(null);
      navigate('archive');
    } catch (e) {
      console.error(e);
      setIsSaving(false);
    }
  };

  if (!generatedStory) {
     return <div className="p-12"><ArrowPathIcon className="animate-spin text-[#B85942] w-6 h-6" /></div>;
  }

  const paragraphs = generatedStory.transcript.split('\n').filter(p => p.trim());

  return (
    <div className="p-6 md:p-12 pb-32 h-full flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-700 overflow-y-auto customized-scrollbar w-full mx-auto max-w-4xl">
      <article className="space-y-10 w-full pt-4 pb-12">
        <header className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <span className="text-[#827A71] text-xs font-bold tracking-[0.2em] uppercase">New Story Draft</span>
          </div>

          <h1 className="font-serif text-4xl md:text-5xl font-medium text-[#2D2824] leading-tight" style={{ textWrap: 'balance' }}>
            {generatedStory.title}
          </h1>
        </header>

        {audioUrl && (
           <section aria-label="Audio playback" className="my-10 max-w-2xl">
              <audio src={audioUrl} controls className="w-full rounded-full bg-[#FAF8F5]" />
           </section>
        )}

        <div className="prose prose-lg md:prose-xl text-[#4A433D] font-serif leading-relaxed mt-12 pt-12 border-t border-[#EAE5DD]">
          {paragraphs.map((p, i) => (
             <p key={i} className={`text-2xl md:text-3xl text-[#2D2824] leading-relaxed mb-8 ${i === paragraphs.length - 1 ? 'font-medium text-[#B85942] italic' : ''}`} style={{ textWrap: 'pretty' }}>
                {p}
             </p>
          ))}
        </div>

        <div className="pt-16 pb-12 flex justify-center w-full border-t border-[#EAE5DD] mt-16">
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className="w-full max-w-sm bg-[#2D2824] text-white px-8 py-5 rounded-full text-lg font-medium hover:bg-[#4A433D] transition-colors shadow-xl flex items-center justify-center focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2D2824] focus-visible:ring-offset-2 disabled:opacity-50"
          >
            {isSaving ? <ArrowPathIcon className="animate-spin mr-3 w-5 h-5" /> : <CheckIcon className="w-5 h-5 mr-3" aria-hidden="true" />} Save to Archive
          </button>
        </div>
      </article>
    </div>
  );
}
