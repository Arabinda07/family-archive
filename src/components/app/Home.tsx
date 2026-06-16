import React, { useEffect, useState } from 'react';
import { Route } from '../../types';
import { MicrophoneIcon, UserPlusIcon, MusicalNoteIcon, ArrowPathIcon } from '@heroicons/react/24/outline';
import { getFamilyMembers, FamilyMember } from '../../firebase/db';

interface HomeProps {
  navigate: (route: Route) => void;
  familyId?: string;
  family?: any;
}

export default function Home({ navigate, familyId, family }: HomeProps) {
  const [members, setMembers] = useState<FamilyMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (familyId) {
      getFamilyMembers(familyId).then(m => {
        setMembers(m);
        setLoading(false);
      });
    }
  }, [familyId]);

  return (
    <div className="px-6 md:px-12 pb-32 animate-in fade-in slide-in-from-bottom-4 duration-700 mx-auto w-full max-w-4xl">
      <header className="space-y-3 pt-6 border-b border-[#E5E0D8] pb-10 mb-12">
        <h2 aria-label="Family Name" className="text-[#B85942] text-xs font-bold tracking-[0.2em] uppercase">{family?.name || "Your Family"}</h2>
        <h1 className="font-serif text-4xl md:text-5xl text-[#2D2824] leading-tight font-medium">Memory Home</h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Left Column: Primary Action */}
        <div className="md:col-span-7 space-y-10">
          <section className="space-y-6" aria-labelledby="this-weeks-chapter">
            <h2 id="this-weeks-chapter" className="font-serif text-2xl text-[#4A433D]">This Week's Chapter</h2>
            <div className="bg-white rounded-3xl p-8 md:p-12 border border-[#E5E0D8] shadow-sm relative overflow-hidden group">
              <div className="relative z-10">
                <span aria-label="Current Week" className="text-[#827A71] text-[10px] font-bold tracking-[0.15em] uppercase mb-4 inline-flex items-center">
                  <MusicalNoteIcon className="w-3 h-3 mr-2" />
                  Prompt of the Week
                </span>
                <p className="font-serif text-2xl md:text-3xl text-[#2D2824] leading-tight mb-8" style={{ textWrap: 'balance' }}>
                  "What was the first meal you cooked after moving away from home?"
                </p>
                <button 
                  onClick={() => navigate('record')}
                  className="bg-[#2D2824] text-white px-8 py-4 rounded-full font-medium hover:bg-[#4A433D] transition-colors inline-flex items-center shadow-lg text-base focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-offset-2 focus-visible:ring-[#2D2824]"
                >
                  <MicrophoneIcon className="w-5 h-5 mr-3" aria-hidden="true" /> Record Answer
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Family Members */}
        <div className="md:col-span-5 space-y-8">
          <section className="space-y-6" aria-labelledby="family-members-heading">
            <div className="flex items-center justify-between pb-2 border-b border-[#E5E0D8]">
                <h2 id="family-members-heading" className="font-serif text-2xl text-[#2D2824]">Family Members</h2>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
               {loading ? (
                 <div className="col-span-2 flex justify-center py-6"><ArrowPathIcon className="animate-spin text-[#B85942] w-6 h-6" /></div>
               ) : members.map((member, i) => (
                 <div key={i} className="flex flex-col items-center justify-center bg-white border border-[#E5E0D8] p-6 rounded-3xl text-center shadow-sm">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center font-serif text-2xl mb-4 bg-[#D4A373]/20 text-[#B85942]`} aria-hidden="true">
                      {(member.name?.charAt(0) || '?').toUpperCase()}
                    </div>
                    <h3 className="font-medium text-[#2D2824] text-base mb-1">{member.name}</h3>
                    <p className="text-[10px] text-[#827A71] uppercase tracking-[0.15em] font-bold">{member.role}</p>
                 </div>
               ))}
               
               <button onClick={() => navigate('invite_member')} className="flex flex-col items-center justify-center bg-[#FAF8F5] border-2 border-dashed border-[#D4A373] p-6 rounded-3xl text-center hover:bg-[#F2EFE9] transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#D4A373] focus-visible:ring-offset-2">
                   <UserPlusIcon className="w-6 h-6 text-[#827A71] mb-2" aria-hidden="true" />
                   <span className="font-medium text-[#827A71] text-xs">Invite Member</span>
               </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
