import React from 'react';
import { Route } from '../../types';
import { MicrophoneIcon, BookOpenIcon, HeartIcon, ArrowRightIcon, PlusIcon, MinusIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import { useAuth } from '../../firebase/AuthContext';

interface LandingPageProps {
  navigate: (route: Route) => void;
}

export default function LandingPage({ navigate }: LandingPageProps) {
  const { signInWithGoogle } = useAuth();
  
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#2D2824] font-sans flex flex-col">
      <header className="px-6 py-5 flex items-center justify-between border-b border-[#E5E0D8] bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <HeartSolidIcon className="w-5 h-5 text-[#B85942]" aria-hidden="true" />
          <span className="font-serif text-2xl font-semibold tracking-tight text-[#B85942]">Parichay.</span>
        </div>
        <button 
          onClick={signInWithGoogle} 
          className="bg-[#2D2824] text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-[#4A433D] transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2D2824]"
        >
          Sign in
        </button>
      </header>

      <main className="flex-1 flex flex-col items-center">
        {/* Hero Section */}
        <section className="w-full px-6 py-24 md:py-32 flex flex-col items-center text-center max-w-4xl mx-auto">
          <h1 className="font-serif text-5xl md:text-7xl font-semibold leading-tight text-[#2D2824] mb-8" style={{ textWrap: 'balance' }}>
            The living library of your lineage.
          </h1>
          <p className="text-xl md:text-2xl text-[#827A71] font-serif italic max-w-2xl mb-12 leading-relaxed" style={{ textWrap: 'pretty' }}>
            Ask the questions you've always wanted to ask. Record the answers. Preserve the essence of your family—one story at a time.
          </p>

          <button 
            onClick={signInWithGoogle} 
            className="bg-[#B85942] text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-[#a04a35] transition-all flex items-center shadow-lg group focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-offset-2 focus-visible:ring-[#B85942]"
          >
            Create Your Family Archive <ArrowRightIcon className="ml-2 group-hover:translate-x-1 transition-transform w-5 h-5" aria-hidden="true" />
          </button>
        </section>

        {/* Features Section */}
        <section className="w-full bg-white border-y border-[#E5E0D8] py-24 px-6 relative overflow-hidden">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12 text-center md:text-left">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#FAF8F5] text-[#D4A373] flex items-center justify-center mx-auto md:mx-0" aria-hidden="true">
                <MicrophoneIcon className="w-6 h-6" />
              </div>
              <h2 className="font-serif text-2xl font-medium">Record Memories</h2>
              <p className="text-[#645C55] leading-relaxed">Let go of the keyboard. Use our frictionless audio interface to capture stories exactly as they are spoken.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#FAF8F5] text-[#D4A373] flex items-center justify-center mx-auto md:mx-0" aria-hidden="true">
                <BookOpenIcon className="w-6 h-6" />
              </div>
              <h2 className="font-serif text-2xl font-medium">Build the Library</h2>
              <p className="text-[#645C55] leading-relaxed">Stories are automatically transcribed and organized into a lasting, searchable family timeline.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#FAF8F5] text-[#D4A373] flex items-center justify-center mx-auto md:mx-0" aria-hidden="true">
                <HeartIcon className="w-6 h-6" />
              </div>
              <h2 className="font-serif text-2xl font-medium">Connect Across Time</h2>
              <p className="text-[#645C55] leading-relaxed">Establish a weekly ritual of connection. Share gentle prompts that invite elders to revisit their distinct journeys.</p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="w-full max-w-3xl mx-auto px-6 py-24" aria-labelledby="faq-heading">
          <div className="text-center mb-12">
            <h2 id="faq-heading" className="font-serif text-4xl font-medium text-[#2D2824] mb-4">Questions & Answers</h2>
            <p className="text-[#827A71] text-lg">Understanding how Parichay works.</p>
          </div>
          
          <div className="space-y-4">
            <details className="group bg-white border border-[#E5E0D8] rounded-2xl overflow-hidden [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between p-6 font-serif text-xl font-medium cursor-pointer text-[#2D2824] hover:bg-[#FAF8F5] transition-colors focus-visible:outline-none focus-visible:bg-[#FAF8F5]">
                How is this different from a group chat?
                <span className="relative flex-shrink-0 ml-1.5 w-5 h-5">
                  <PlusIcon className="absolute inset-0 opacity-100 group-open:opacity-0 transition-opacity w-5 h-5" aria-hidden="true" />
                  <MinusIcon className="absolute inset-0 opacity-0 group-open:opacity-100 transition-opacity w-5 h-5" aria-hidden="true" />
                </span>
              </summary>
              <div className="px-6 pb-6 text-[#645C55] leading-relaxed border-t border-[#E5E0D8] pt-4">
                <p>Group chats are ephemeral and chaotic. Pictures get lost, stories are fragmented, and the context fades. Parichay provides a sanctuary dedicated strictly to oral history, structured thoughtfully so future generations can return to it like a timeless family album.</p>
              </div>
            </details>

            <details className="group bg-white border border-[#E5E0D8] rounded-2xl overflow-hidden [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between p-6 font-serif text-xl font-medium cursor-pointer text-[#2D2824] hover:bg-[#FAF8F5] transition-colors focus-visible:outline-none focus-visible:bg-[#FAF8F5]">
                Do my parents need to install the app?
                <span className="relative flex-shrink-0 ml-1.5 w-5 h-5">
                  <PlusIcon className="absolute inset-0 opacity-100 group-open:opacity-0 transition-opacity w-5 h-5" aria-hidden="true" />
                  <MinusIcon className="absolute inset-0 opacity-0 group-open:opacity-100 transition-opacity w-5 h-5" aria-hidden="true" />
                </span>
              </summary>
              <div className="px-6 pb-6 text-[#645C55] leading-relaxed border-t border-[#E5E0D8] pt-4">
                <p>No heavily-involved installations are needed. They will receive gentle SMS or email links that open a beautifully simple recording screen directly in their browser. Just tap the microphone and speak.</p>
              </div>
            </details>

            <details className="group bg-white border border-[#E5E0D8] rounded-2xl overflow-hidden [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between p-6 font-serif text-xl font-medium cursor-pointer text-[#2D2824] hover:bg-[#FAF8F5] transition-colors focus-visible:outline-none focus-visible:bg-[#FAF8F5]">
                Who has access to the recordings?
                <span className="relative flex-shrink-0 ml-1.5 w-5 h-5">
                  <PlusIcon className="absolute inset-0 opacity-100 group-open:opacity-0 transition-opacity w-5 h-5" aria-hidden="true" />
                  <MinusIcon className="absolute inset-0 opacity-0 group-open:opacity-100 transition-opacity w-5 h-5" aria-hidden="true" />
                </span>
              </summary>
              <div className="px-6 pb-6 text-[#645C55] leading-relaxed border-t border-[#E5E0D8] pt-4">
                <p>Parichay is fiercely private. We do not integrate with social feeds, public timelines, or followers. The only people who can access your archive are the individuals you explicitly invite to your digital Family Estate.</p>
              </div>
            </details>

            <details className="group bg-white border border-[#E5E0D8] rounded-2xl overflow-hidden [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between p-6 font-serif text-xl font-medium cursor-pointer text-[#2D2824] hover:bg-[#FAF8F5] transition-colors focus-visible:outline-none focus-visible:bg-[#FAF8F5]">
                Does it support non-English languages?
                <span className="relative flex-shrink-0 ml-1.5 w-5 h-5">
                  <PlusIcon className="absolute inset-0 opacity-100 group-open:opacity-0 transition-opacity w-5 h-5" aria-hidden="true" />
                  <MinusIcon className="absolute inset-0 opacity-0 group-open:opacity-100 transition-opacity w-5 h-5" aria-hidden="true" />
                </span>
              </summary>
              <div className="px-6 pb-6 text-[#645C55] leading-relaxed border-t border-[#E5E0D8] pt-4">
                <p>Absolutely. You can speak in the language you are most comfortable with. We generate transcripts recognizing multiple regional dialects, ensuring your native voice is preserved exactly as it sounds.</p>
              </div>
            </details>
          </div>
        </section>
      </main>

      <footer className="py-12 bg-[#2D2824] text-[#EAE5DD] text-center border-t border-[#4A433D]">
        <h2 className="font-serif text-2xl font-medium text-white mb-2">Parichay.</h2>
        <p className="text-sm text-[#827A71]">&copy; {new Date().getFullYear()} Parichay. All rights reserved.</p>
      </footer>
    </div>
  );
}
