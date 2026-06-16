export type Route = 
  | 'landing'
  | 'create_family'
  | 'invite_member'
  | 'home' 
  | 'record' 
  | 'generating' 
  | 'story_preview' 
  | 'archive';

export interface Story {
  id: string;
  title: string;
  date: string;
  narrator: string;
  audioUrl?: string;
  text: string;
  prompt: string;
  duration?: string;
  year?: string;
}
