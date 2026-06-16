import React, { ReactNode } from 'react';
import { Route } from '../../types';
import { BookOpenIcon, MicrophoneIcon } from '@heroicons/react/24/outline';

interface DashboardLayoutProps {
  currentRoute: Route;
  navigate: (route: Route) => void;
  children: ReactNode;
}

export default function DashboardLayout({ currentRoute, navigate, children }: DashboardLayoutProps) {
  const isInterview = ['home', 'record', 'generating', 'story_preview'].includes(currentRoute);
  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F5] text-[#2D2824] font-sans">
      {/* Topbar */}
      <header className="px-6 py-5 flex items-center justify-center border-b border-[#E5E0D8] bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <button className="font-serif text-2xl font-semibold tracking-tight text-[#B85942] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85942] rounded-md px-2" onClick={() => navigate('home')}>
           Parichay.
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto flex flex-col pt-8 pb-32">
        {children}
      </main>

      {/* Fixed Bottom Nav Container */}
      <div className="fixed bottom-0 left-0 right-0 z-50 pointer-events-none pb-6 px-6">
        <nav aria-label="Primary" className="pointer-events-auto bg-white/90 backdrop-blur-xl border border-[#E5E0D8] mx-auto shadow-lg rounded-full flex items-center justify-around px-2 py-2 max-w-sm">
          <button 
            onClick={() => navigate('home')}
            aria-current={isInterview ? 'page' : undefined}
            className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85942] ${isInterview ? 'bg-[#FAF8F5] text-[#B85942] shadow-sm' : 'text-[#827A71] hover:text-[#4A433D] hover:bg-[#FAF8F5]'}`}
          >
            <MicrophoneIcon className="w-5 h-5" aria-hidden="true" />
            <span className="text-sm font-medium tracking-wide">Interview</span>
          </button>
          
          <button 
            onClick={() => navigate('archive')}
            aria-current={currentRoute === 'archive' ? 'page' : undefined}
            className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85942] ${currentRoute === 'archive' ? 'bg-[#FAF8F5] text-[#B85942] shadow-sm' : 'text-[#827A71] hover:text-[#4A433D] hover:bg-[#FAF8F5]'}`}
          >
            <BookOpenIcon className="w-5 h-5" aria-hidden="true" />
            <span className="text-sm font-medium tracking-wide">Archive</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
