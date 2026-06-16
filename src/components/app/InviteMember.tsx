import React from 'react';
import { Route } from '../../types';
import { ArrowLeftIcon, PaperAirplaneIcon } from '@heroicons/react/24/outline';

interface InviteMemberProps {
  navigate: (route: Route) => void;
}

export default function InviteMember({ navigate }: InviteMemberProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('home');
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F5] text-[#2D2824] font-sans">
      <header className="px-6 py-5 flex items-center justify-between border-b border-[#E5E0D8] bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <button onClick={() => navigate('home')} aria-label="Go back to Home" className="text-[#827A71] hover:text-[#4A433D] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#827A71] rounded-full p-1">
            <ArrowLeftIcon className="w-5 h-5" aria-hidden="true" />
        </button>
        <span className="font-serif text-2xl font-semibold tracking-tight text-[#B85942]">Parichay.</span>
        <div className="w-6" aria-hidden="true"></div>
      </header>
      
      <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-lg bg-white rounded-3xl border border-[#E5E0D8] shadow-sm p-8 md:p-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
           <div className="text-center space-y-3 mb-10">
             <h1 className="font-serif text-3xl md:text-4xl font-medium text-[#2D2824]">Grow the Archive.</h1>
             <p className="text-[#827A71] text-base md:text-lg">Send a direct link for them to start recording. No downloads required.</p>
           </div>
           
           <form onSubmit={handleSubmit} className="space-y-6">
             <div className="space-y-3">
               <label htmlFor="member-name" className="block text-xs font-bold tracking-[0.15em] text-[#827A71] uppercase pl-1">Member's Name</label>
               <input 
                 id="member-name"
                 type="text" 
                 placeholder="e.g. Papa" 
                 className="w-full px-5 py-4 text-lg bg-[#FAF8F5] border border-[#E5E0D8] rounded-2xl focus:outline-none focus:border-[#D4A373] focus:ring-2 focus:ring-[#D4A373] transition-all placeholder:text-[#C4BCB3]"
                 required
                 autoFocus
               />
             </div>

             <div className="space-y-3">
               <label htmlFor="phone-number" className="block text-xs font-bold tracking-[0.15em] text-[#827A71] uppercase pl-1">Phone Number</label>
               <input 
                 id="phone-number"
                 type="tel" 
                 placeholder="Mobile Number" 
                 className="w-full px-5 py-4 text-lg bg-[#FAF8F5] border border-[#E5E0D8] rounded-2xl focus:outline-none focus:border-[#D4A373] focus:ring-2 focus:ring-[#D4A373] transition-all placeholder:text-[#C4BCB3]"
                 required
               />
             </div>
             
             <button 
               type="submit" 
               className="w-full bg-[#B85942] text-white px-6 py-4 mt-4 rounded-full text-lg font-medium hover:bg-[#a04a35] transition-all flex items-center justify-center shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-offset-2 focus-visible:ring-[#B85942]"
             >
               <PaperAirplaneIcon className="w-5 h-5 mr-2" aria-hidden="true" /> Send SMS Invite
             </button>
           </form>
        </div>
      </main>
    </div>
  );
}
