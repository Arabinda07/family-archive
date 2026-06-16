import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  query, 
  where,
  serverTimestamp,
  updateDoc,
  writeBatch
} from "firebase/firestore";
import { db, auth } from "./config";
import { handleFirestoreError, OperationType } from "./errors";

export interface Family {
  id: string;
  name: string;
  createdAt: any;
  createdBy: string;
  memberIds: string[];
}

export interface FamilyMember {
  id: string; // userId
  userId: string;
  name: string;
  role: string;
  joinedAt: any;
}

export interface Story {
  id: string;
  title: string;
  transcript: string;
  speakerId: string;
  speakerName: string;
  date: string;
  year: string;
  duration: string;
  createdAt: any;
}

export const createFamily = async (name: string): Promise<Family> => {
  if (!auth.currentUser) throw new Error("Unauthenticated");
  
  const familyRef = doc(collection(db, "families"));
  const memberRef = doc(db, "families", familyRef.id, "members", auth.currentUser.uid);
  
  try {
    const batch = writeBatch(db);
    const familyData = {
      name,
      createdAt: serverTimestamp(),
      createdBy: auth.currentUser.uid,
      memberIds: [auth.currentUser.uid]
    };
    batch.set(familyRef, familyData);
    
    const memberData = {
      userId: auth.currentUser.uid,
      name: auth.currentUser.displayName || "Unknown",
      role: "Creator",
      joinedAt: serverTimestamp()
    };
    batch.set(memberRef, memberData);
    
    await batch.commit();
    return { id: familyRef.id, ...familyData } as any;
  } catch(error) {
    handleFirestoreError(error, OperationType.CREATE, "families/" + familyRef.id);
    throw error;
  }
}

export const getMyFamilies = async (): Promise<Family[]> => {
  if (!auth.currentUser) return [];
  try {
    const q = query(collection(db, "families"), where("memberIds", "array-contains", auth.currentUser.uid));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Family));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, "families");
    return [];
  }
}

export const getFamilyMembers = async (familyId: string): Promise<FamilyMember[]> => {
  if (!auth.currentUser) return [];
  try {
    const q = collection(db, `families/${familyId}/members`);
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as FamilyMember));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, `families/${familyId}/members`);
    return [];
  }
}

export const createStory = async (
  familyId: string, 
  title: string, 
  transcript: string, 
  durationMs: number
): Promise<Story> => {
  if (!auth.currentUser) throw new Error("Unauthenticated");
  
  const storyRef = doc(collection(db, `families/${familyId}/stories`));
  const dateObj = new Date();
  const date = dateObj.toLocaleDateString("en-US", { month: 'short', day: 'numeric' });
  const year = dateObj.getFullYear().toString();
  
  const minutes = Math.floor(durationMs / 60);
  const seconds = durationMs % 60;
  const duration = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  
  try {
    const storyData = {
      title,
      transcript,
      speakerId: auth.currentUser.uid,
      speakerName: auth.currentUser.displayName || "Unknown",
      date,
      year,
      duration,
      createdAt: serverTimestamp()
    };
    await setDoc(storyRef, storyData);
    return { id: storyRef.id, ...storyData } as any;
  } catch(error) {
    handleFirestoreError(error, OperationType.CREATE, `families/${familyId}/stories/${storyRef.id}`);
    throw error;
  }
}

export const getStories = async (familyId: string): Promise<Story[]> => {
  if (!auth.currentUser) return [];
  try {
    const q = collection(db, `families/${familyId}/stories`);
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Story));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, `families/${familyId}/stories`);
    return [];
  }
}
