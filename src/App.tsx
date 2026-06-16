import { useState, useEffect } from 'react';
import { Route } from './types';
import DashboardLayout from './components/app/DashboardLayout';
import Home from './components/app/Home';
import RecordStory from './components/app/RecordStory';
import GeneratingStory from './components/app/GeneratingStory';
import StoryPreview from './components/app/StoryPreview';
import FamilyArchive from './components/app/FamilyArchive';
import CreateFamily from './components/app/CreateFamily';
import InviteMember from './components/app/InviteMember';
import LandingPage from './components/public/LandingPage';
import { useAuth } from './firebase/AuthContext';
import { getMyFamilies } from './firebase/db';
import { ArrowPathIcon } from '@heroicons/react/24/outline';

export default function App() {
  const { user, loading } = useAuth();
  const [currentRoute, setCurrentRoute] = useState<Route>('landing');
  const [checkingFamilies, setCheckingFamilies] = useState(false);
  const [families, setFamilies] = useState<any[]>([]);

  // State for the AI story generation flow
  const [recordingData, setRecordingData] = useState<{audioBase64: string, mimeType: string, prompt: string, duration: number} | null>(null);
  const [generatedStory, setGeneratedStory] = useState<{title: string, transcript: string} | null>(null);

  useEffect(() => {
    if (user && currentRoute === 'landing') {
      let isMounted = true;
      setCheckingFamilies(true);
      getMyFamilies().then(fams => {
        if (!isMounted) return;
        setFamilies(fams);
        if (fams.length === 0) {
          setCurrentRoute('create_family');
        } else {
          setCurrentRoute('home');
        }
        setCheckingFamilies(false);
      }).catch(err => {
        console.error(err);
        setCheckingFamilies(false);
      });
      return () => { isMounted = false; };
    }
    if (!user && currentRoute !== 'landing' && !loading) {
      setCurrentRoute('landing');
    }
  }, [user, currentRoute, loading]);

  const navigate = (route: Route) => {
    setCurrentRoute(route);
  };

  if (loading || checkingFamilies) {
     return (
       <div className="h-screen w-full flex items-center justify-center bg-[#FAF8F5]">
         <ArrowPathIcon className="animate-spin text-[#B85942] w-12 h-12" />
       </div>
     );
  }

  if (!user || currentRoute === 'landing') {
    return <LandingPage navigate={navigate} />;
  }

  if (currentRoute === 'create_family') {
    return <CreateFamily navigate={navigate} />;
  }

  if (currentRoute === 'invite_member') {
    return <InviteMember navigate={navigate} />;
  }

  return (
    <DashboardLayout currentRoute={currentRoute} navigate={navigate}>
      {currentRoute === 'home' && <Home navigate={navigate} familyId={families[0]?.id} family={families[0]} />}
      {currentRoute === 'record' && <RecordStory navigate={navigate} familyId={families[0]?.id} setRecordingData={setRecordingData} />}
      {currentRoute === 'generating' && <GeneratingStory navigate={navigate} recordingData={recordingData} setGeneratedStory={setGeneratedStory} />}
      {currentRoute === 'story_preview' && <StoryPreview navigate={navigate} familyId={families[0]?.id} generatedStory={generatedStory} recordingData={recordingData} setGeneratedStory={setGeneratedStory} setRecordingData={setRecordingData} />}
      {currentRoute === 'archive' && <FamilyArchive familyId={families[0]?.id} />}
    </DashboardLayout>
  );
}

