import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, doc, setDoc, getDoc } from 'firebase/firestore';
import { User } from '../../types';

// Firebase konfiguratsiyasi (.env orqali o'qiladi)
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDemoKeyForLexCourt2026",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "lexcourt.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "lexcourt",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "lexcourt.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "123456789012",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:123456789012:web:abcdef1234567890"
};

export const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const db = getFirestore(app);

export interface FirestoreUserDoc extends User {
  passwordHash: string;
  updatedAt: string;
}

/**
 * Ro'yxatdan o'tgan foydalanuvchini Firestore ma'lumotlar bazasiga 'users' to'plamiga saqlash
 */
export async function saveUserToFirestore(userData: User, passwordHash: string): Promise<{ success: boolean; error?: string }> {
  try {
    const userRef = doc(db, 'users', userData.id);
    const payload: FirestoreUserDoc = {
      ...userData,
      passwordHash,
      updatedAt: new Date().toISOString()
    };
    
    // Firestorega saqlash (timeout bilan kafolatlanadi)
    const timeoutPromise = new Promise<{ success: boolean; error: string }>((_, reject) =>
      setTimeout(() => reject(new Error("Firestore tarmoq vaqti tugadi")), 4000)
    );

    await Promise.race([
      setDoc(userRef, payload, { merge: true }),
      timeoutPromise
    ]);

    console.info(`[Firestore] Foydalanuvchi (${userData.email}) Firestore bazasiga muvaffaqiyatli saqlandi.`);
    return { success: true };
  } catch (err: any) {
    console.warn('[Firestore] Ogohlantirish: Firestorega saqlashda uzilish (lokal kesh saqlandi):', err?.message || err);
    return { success: false, error: err?.message };
  }
}

/**
 * Firestore bazasidan foydalanuvchini ID orqali olish
 */
export async function getUserFromFirestore(userId: string): Promise<FirestoreUserDoc | null> {
  try {
    const userRef = doc(db, 'users', userId);
    const snap = await getDoc(userRef);
    if (snap.exists()) {
      return snap.data() as FirestoreUserDoc;
    }
    return null;
  } catch (err) {
    console.warn('[Firestore] Olishda xatolik:', err);
    return null;
  }
}
