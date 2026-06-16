import React, { useEffect, useState } from 'react';
import { Route } from '../../types';
import { ArrowPathIcon, BookOpenIcon } from '@heroicons/react/24/outline';
import { PlayIcon } from '@heroicons/react/24/solid';
import { getStories, Story } from '../../firebase/db';

interface FamilyArchiveProps {
  familyId?: string;
}

export default function FamilyArchive({ familyId }: FamilyArchiveProps) {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (familyId) {
      getStories(familyId).then(s => {
        // Sort by createdAt desc
        s.sort((a, b) => b.createdAt?.toMillis() - a.createdAt?.toMillis());
        setStories(s);
        setLoading(false);
      });
    } else {
        setLoading(false);
    }
  }, [familyId]);

  return (
    <div className="px-6 md:px-12 pb-32 animate-in fade-in slide-in-from-bottom-4 duration-700 mx-auto w-full max-w-4xl">
      <header className="space-y-3 pt-6 border-b border-[#E5E0D8] pb-10 mb-12">
        <h1 className="font-serif text-4xl md:text-5xl text-[#2D2824] leading-tight font-medium">Family Timeline</h1>
        <p className="text-[#827A71] text-base font-medium tracking-wide">{stories.length} stories chronologically preserved.</p>
      </header>

      {loading ? (
        <div className="flex justify-center p-12"><ArrowPathIcon className="animate-spin text-[#B85942] w-10 h-10" /></div>
      ) : stories.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-[#D4A373] rounded-3xl bg-[#FAF8F5]">
           <BookOpenIcon className="w-12 h-12 text-[#D4A373] mb-4" />
           <p className="font-serif text-xl text-[#2D2824]">No stories yet</p>
           <p className="text-[#827A71] mt-2">Check back after your first recording.</p>
        </div>
      ) : (
      <div className="relative border-l-2 border-[#D4A373] ml-4 md:ml-8 pl-10 space-y-16 py-4 pb-24">
        {stories.map((story) => (
          <div key={story.id} className="relative group">
            <div className="absolute w-4 h-4 bg-[#B85942] rounded-full -left-[49px] top-1.5 ring-8 ring-[#FAF8F5] transition-transform group-hover:scale-125 duration-300" aria-hidden="true"></div>
            <span className="font-bold tracking-[0.2em] text-[#B85942] text-sm uppercase block mb-4">{story.year}</span>
            <button className="w-full text-left bg-white rounded-3xl border border-[#E5E0D8] p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B85942] focus-visible:ring-offset-2">
              <h3 className="font-serif text-2xl md:text-3xl text-[#2D2824] font-medium mb-6 leading-tight group-hover:text-[#B85942] transition-colors">{story.title}</h3>
              
              <div className="flex flex-wrap items-center justify-between text-xs font-bold tracking-[0.15em] text-[#827A71] uppercase gap-4">
                <div className="flex items-center space-x-3">
                  <span>{story.date}</span>
                  <span className="text-[#EAE5DD] text-xl" aria-hidden="true">•</span>
                  <span className="text-[#B85942]">{story.speakerName}</span>
                </div>
                <span className="flex items-center bg-[#F2EFE9] text-[#B85942] px-4 py-2 rounded-full"><PlayIcon className="w-3 h-3 mr-2 fill-current" aria-hidden="true" /> {story.duration}</span>
              </div>
            </button>
          </div>
        ))}
      </div>
      )}
    </div>
  );
}
