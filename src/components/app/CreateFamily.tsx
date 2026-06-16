import React, { useState } from 'react';
import { Route } from '../../types';
import { ArrowRightIcon, ArrowLeftIcon, ArrowPathIcon } from '@heroicons/react/24/outline';
import { createFamily } from '../../firebase/db';

interface CreateFamilyProps {
  navigate: (route: Route) => void;
}

export default function CreateFamily({ navigate }: CreateFamilyProps) {
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      await createFamily(name);
      // Let App.tsx useEffect redirect us after reloading families?
      // Since App.tsx holds the top-level state, we can just trigger a re-render.
      // But we just navigate to 'home'. Wait, App.tsx only checks families on 'landing' currently OR if they change?
      // Let's reload the window or App.tsx needs to reload families. Let's just reload the window for now to fetch the family.
      window.location.reload();
    } catch (err) {
      console.error(err);
      setError('Could not create family. Try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F5] text-[#2D2824] font-sans">
      <header className="px-6 py-5 flex items-center justify-between border-b border-[#E5E0D8] bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <button 
          onClick={() => navigate('landing')} 
          aria-label="Go back to Home" 
          className="text-[#827A71] hover:text-[#4A433D] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#827A71] rounded-full p-1"
        >
          <ArrowLeftIcon className="w-5 h-5" aria-hidden="true" />
        </button>
        <span className="font-serif text-2xl font-semibold tracking-tight text-[#B85942]">Parichay.</span>
        <div className="w-7" aria-hidden="true"></div>
      </header>
      
      <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-lg bg-white rounded-3xl border border-[#E5E0D8] shadow-sm p-8 md:p-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
           <div className="text-center space-y-3 mb-10">
             <h1 className="font-serif text-3xl md:text-4xl font-medium text-[#2D2824]">Welcome to Parichay.</h1>
             <p className="text-[#827A71] text-base md:text-lg">Let's create your family's living archive.</p>
           </div>
           
           <form onSubmit={handleSubmit} className="space-y-6">
             <div className="space-y-3">
               <label htmlFor="family-name" className="block text-xs font-bold tracking-[0.15em] text-[#827A71] uppercase pl-1">Family Name</label>
               <input 
                 id="family-name"
                 type="text" 
                 value={name}
                 onChange={(e) => setName(e.target.value)}
                 placeholder="e.g. The Sharma Family" 
                 className="w-full px-5 py-4 text-lg bg-[#FAF8F5] border border-[#E5E0D8] rounded-2xl focus:outline-none focus:border-[#D4A373] focus:ring-2 focus:ring-[#D4A373] transition-all placeholder:text-[#C4BCB3]"
                 required
                 autoFocus
                 disabled={isLoading}
               />
               {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
             </div>
             
             <button 
               type="submit" 
               disabled={isLoading}
               className="w-full bg-[#2D2824] text-white px-6 py-4 mt-4 rounded-full text-lg font-medium hover:bg-[#4A433D] transition-all flex items-center justify-center shadow-lg group focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-offset-2 focus-visible:ring-[#2D2824] disabled:opacity-50"
             >
               {isLoading ? <ArrowPathIcon className="animate-spin w-5 h-5" /> : <>Start Archive <ArrowRightIcon className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" aria-hidden="true" /></>}
             </button>
           </form>
        </div>
      </main>
    </div>
  );
}
