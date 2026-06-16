import React, { useState, useEffect, useRef } from 'react';
import { Route } from '../../types';
import { MicrophoneIcon, StopIcon, ArrowPathIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { MicrophoneIcon as MicrophoneSolid, StopIcon as StopSolid } from '@heroicons/react/24/solid';

interface RecordStoryProps {
  navigate: (route: Route) => void;
  familyId?: string;
  setRecordingData: (data: {audioBase64: string, mimeType: string, prompt: string, duration: number} | null) => void;
}

export default function RecordStory({ navigate, familyId, setRecordingData }: RecordStoryProps) {
  const [isRecording, setIsRecording] = useState(false);
  const isRecordingRef = useRef(false);
  const [hasRecorded, setHasRecorded] = useState(false);
  const [time, setTime] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const promptQuestion = "What was the first meal you cooked after moving away from home?";

  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataArrayRef = useRef<Uint8Array | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const smoothedVolumeRef = useRef(0);
  
  const glowContainerRef = useRef<HTMLDivElement>(null);
  const emberRef1 = useRef<HTMLDivElement>(null);
  const emberRef2 = useRef<HTMLDivElement>(null);
  const coreButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let interval: any;
    if (isRecording) {
      interval = setInterval(() => {
        setTime(t => t + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  useEffect(() => {
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
         audioContextRef.current.close().catch(() => {});
      }
    };
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: mediaRecorder.mimeType });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
        setIsProcessing(true);
        
        // Convert Blob to Base64
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = () => {
          const base64data = reader.result as string;
          // Extract just the base64 part, discarding the data URI prefix
          const base64 = base64data.split(',')[1];
          setRecordingData({
            audioBase64: base64,
            mimeType: mediaRecorder.mimeType,
            prompt: promptQuestion,
            duration: time
          });
          setIsProcessing(false);
        };
      };

      mediaRecorder.start();
      setIsRecording(true);
      isRecordingRef.current = true;
      setHasRecorded(false);
      setTime(0);

      // Disable transitions for smooth RAF updates
      if (glowContainerRef.current) glowContainerRef.current.style.transition = 'none';
      if (emberRef1.current) emberRef1.current.style.transition = 'none';
      if (emberRef2.current) emberRef2.current.style.transition = 'none';
      if (coreButtonRef.current) coreButtonRef.current.style.transition = 'none';

      // Audio Context for magic ember effect
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.5; 
      const source = audioCtx.createMediaStreamSource(stream);
      source.connect(analyser);

      audioContextRef.current = audioCtx;
      analyserRef.current = analyser;
      dataArrayRef.current = new Uint8Array(analyser.frequencyBinCount);

      const renderFrame = () => {
        if (!analyserRef.current || !dataArrayRef.current || !isRecordingRef.current) return;
        analyserRef.current.getByteFrequencyData(dataArrayRef.current);
        
        let sum = 0;
        // Focus primarily on lower/mid human voice frequencies
        const length = Math.floor(dataArrayRef.current.length * 0.5);
        for (let i = 0; i < length; i++) {
          sum += dataArrayRef.current[i];
        }
        const average = sum / length;
        // Normalize roughly between 0 and 1
        const volume = Math.min(1, average / 110); 
        
        // Add minimal noise map for an organic flicker even when quiet
        const flicker = isRecordingRef.current ? (Math.random() * 0.05) : 0;
        
        smoothedVolumeRef.current = smoothedVolumeRef.current * 0.8 + (volume + flicker) * 0.2;
        const v = smoothedVolumeRef.current;

        if (glowContainerRef.current) {
          glowContainerRef.current.style.transform = `scale(${1 + v * 0.08})`;
          glowContainerRef.current.style.boxShadow = `
            0 0 ${40 + v * 60}px ${5 + v * 30}px rgba(184, 89, 66, ${0.15 + v * 0.3}),
            inset 0 0 ${20 + v * 40}px rgba(184, 89, 66, ${0.1 + v * 0.25})
          `;
          glowContainerRef.current.style.borderColor = `rgba(184, 89, 66, ${0.4 + v * 0.6})`;
          glowContainerRef.current.style.backgroundColor = `rgba(184, 89, 66, ${0.05 + v * 0.1})`;
        }
        if (emberRef1.current) {
          emberRef1.current.style.transform = `scale(${1 + v * 0.5}) rotate(${v * 15}deg)`;
          emberRef1.current.style.opacity = `${0.3 + v * 0.7}`;
        }
        if (emberRef2.current) {
          emberRef2.current.style.transform = `scale(${1 + v * 0.7}) rotate(${-v * 10}deg)`;
          emberRef2.current.style.opacity = `${0.2 + v * 0.6}`;
        }
        if (coreButtonRef.current) {
          coreButtonRef.current.style.transform = `scale(${1 + v * 0.12})`;
        }

        animationFrameRef.current = requestAnimationFrame(renderFrame);
      };
      
      renderFrame();

    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Could not access microphone. Please ensure permissions are granted.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecordingRef.current) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
      isRecordingRef.current = false;
      setHasRecorded(true);

      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      setTimeout(() => {
        if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
          audioContextRef.current.close().catch(() => {});
        }
      }, 100);

      // Restore transitions
      const transitionAll = 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
      if (glowContainerRef.current) {
        glowContainerRef.current.style.transition = transitionAll;
        glowContainerRef.current.style.transform = `scale(1)`;
        glowContainerRef.current.style.boxShadow = `none`;
        glowContainerRef.current.style.borderColor = `#E5E0D8`; 
        glowContainerRef.current.style.backgroundColor = `#FFFFFF`;
      }
      if (emberRef1.current) {
        emberRef1.current.style.transition = transitionAll;
        emberRef1.current.style.transform = `scale(1)`;
        emberRef1.current.style.opacity = `0`;
      }
      if (emberRef2.current) {
        emberRef2.current.style.transition = transitionAll;
        emberRef2.current.style.transform = `scale(1)`;
        emberRef2.current.style.opacity = `0`;
      }
      if (coreButtonRef.current) {
        coreButtonRef.current.style.transition = transitionAll;
        coreButtonRef.current.style.transform = `scale(1)`;
      }
    }
  };

  const toggleRecording = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  const handleSave = () => {
    navigate('generating');
  };

  const formattedTime = new Date(time * 1000).toISOString().substring(14, 19);

  return (
    <div className="p-8 h-full flex flex-col items-center justify-center text-center animate-in fade-in slide-in-from-bottom-4 duration-700 my-auto w-full max-w-4xl mx-auto relative">
      <button 
        onClick={() => navigate('home')}
        aria-label="Cancel recording and go back to home"
        className="absolute top-0 right-6 text-[#C4BCB3] hover:text-[#4A433D] hover:bg-[#FAF8F5] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#827A71] rounded-full p-3 z-20"
      >
        <XMarkIcon className="w-7 h-7" aria-hidden="true" />
      </button>

      <div className="space-y-6 mb-20 max-w-2xl px-4 z-10">
        <h1 className="font-serif text-3xl md:text-5xl font-medium text-[#2D2824] leading-snug" style={{ textWrap: 'balance' }}>
          "What was the first meal you cooked after moving away from home?"
        </h1>
      </div>

      <div className="flex flex-col items-center space-y-10 z-10" aria-live="polite">
        <div 
          ref={glowContainerRef}
          className={`
          relative flex items-center justify-center w-64 h-64 rounded-full border-[6px] shadow-sm 
          transition-all duration-[600ms] ease-out-expo
          ${!isRecording && !hasRecorded ? 'border-[#E5E0D8] bg-white' : ''}
          ${hasRecorded ? 'border-[#E5E0D8] bg-[#FAF8F5]' : ''}
        `}>
          
          {/* Always rendered, managed via refs for smooth RAF updates */}
          <div 
            ref={emberRef1} 
            className="absolute inset-0 rounded-full blur-2xl pointer-events-none opacity-0" 
            style={{ background: 'radial-gradient(circle, rgba(184,89,66,0.3) 10%, rgba(184,89,66,0) 70%)' }}
            aria-hidden="true"></div>
          <div 
            ref={emberRef2} 
            className="absolute -inset-8 rounded-full blur-3xl pointer-events-none opacity-0" 
            style={{ background: 'radial-gradient(circle, rgba(212,163,115,0.2) 0%, rgba(212,163,115,0) 60%)' }}
            aria-hidden="true"></div>
          
          {!hasRecorded ? (
            <button 
              ref={coreButtonRef}
              onClick={toggleRecording}
              aria-label={isRecording ? 'Stop Recording' : 'Start Recording'}
              className={`
                flex items-center justify-center w-36 h-36 rounded-full z-10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B85942] focus-visible:ring-offset-4
                ${isRecording ? 'bg-[#B85942] text-white' : 'bg-[#EAE5DD] text-[#B85942] shadow-xl hover:bg-[#D4A373] hover:text-white transition-all duration-300 hover:scale-105'}
              `}
            >
              {isRecording ? <StopSolid className="w-12 h-12 fill-current transform scale-90" aria-hidden="true" /> : <MicrophoneIcon className="w-14 h-14 transform scale-95" aria-hidden="true" />}
            </button>
          ) : (
            <div className="text-center z-10" role="timer" aria-label={`Recorded time ${formattedTime}`}>
               <p className="font-serif text-5xl text-[#2D2824] font-medium">{formattedTime}</p>
               <p className="text-xs text-[#827A71] uppercase tracking-[0.2em] mt-3 font-bold">Recorded</p>
            </div>
          )}
        </div>

        <div className="h-12 flex flex-col items-center justify-center">
          {isRecording && (
            <p className="font-mono text-3xl text-[#B85942] tracking-widest bg-white px-5 py-2.5 rounded-2xl shadow-sm border border-[#EAE5DD] transition-all animate-in zoom-in duration-300" aria-hidden="true">{formattedTime}</p>
          )}
          {!isRecording && !hasRecorded && (
             <p className="text-sm font-semibold tracking-wide text-[#827A71] bg-[#F2EFE9] border border-[#EAE5DD] px-6 py-2.5 rounded-full transition-colors hover:bg-[#EAE5DD]" aria-hidden="true">Tap mic to begin</p>
          )}
        </div>

        {hasRecorded && (
          <div className="flex flex-col items-center space-y-4 w-full pt-6">
            {audioUrl && (
              <audio src={audioUrl} controls className="mb-4 w-full max-w-sm rounded-full bg-[#FAF8F5] border border-[#EAE5DD]" />
            )}
            
            <button 
              onClick={handleSave}
              disabled={isProcessing}
              className="w-full max-w-sm bg-[#2D2824] text-white px-8 py-5 rounded-full font-medium hover:bg-[#4A433D] transition-colors shadow-xl flex justify-center text-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2D2824] focus-visible:ring-offset-2 disabled:opacity-50"
            >
               {isProcessing ? <ArrowPathIcon className="animate-spin text-white w-6 h-6" /> : "Generate Story"}
            </button>
             <button 
              onClick={() => {
                setHasRecorded(false);
                setTime(0);
                setAudioUrl(null);
                setRecordingData(null);
              }}
              className="flex items-center px-8 py-4 rounded-full text-[#827A71] hover:bg-[#EAE5DD] hover:text-[#2D2824] transition-colors font-medium text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#827A71]"
            >
              <ArrowPathIcon className="w-5 h-5 mr-3" aria-hidden="true" /> Discard and retry
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
