import { User } from '../../types';
import { saveUserToFirestore } from './firebase';

export interface RegisterDTO {
  fullName: string;
  email: string;
  university: string;
  course: number | string;
  password: string;
  confirmPassword: string;
}

export interface LoginDTO {
  email: string;
  password: string;
  rememberMe?: boolean;
}

interface StoredAccount {
  user: User;
  passwordHash: string;
}

const STORAGE_KEY_USERS = 'lexcourt_users_v3';
const STORAGE_KEY_CURRENT_USER = 'lexcourt_current_user_v3';

// Web Crypto SHA-256 orqali parolni xeshlash
export async function hashPassword(plainText: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(plainText);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Boshlang'ich demo hisobni kiritish
async function ensureDemoUser(): Promise<void> {
  const users = getStoredUsers();
  const demoEmail = 'demo@lexcourt.uz';
  
  if (!users.some(u => u.user.email.toLowerCase() === demoEmail)) {
    const demoHash = await hashPassword('demo12345');
    const demoUser: User = {
      id: 'demo-user-id-001',
      fullName: 'Jasur Alimov',
      email: demoEmail,
      university: 'TDYU',
      course: 3,
      avatarColor: '#F59E0B',
      createdAt: new Date().toISOString()
    };
    users.push({ user: demoUser, passwordHash: demoHash });
    localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
    
    // Firestorega ham fon rejimida sinxronizatsiya
    saveUserToFirestore(demoUser, demoHash).catch(() => {});
  }
}

function getStoredUsers(): StoredAccount[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY_USERS);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveStoredUsers(users: StoredAccount[]) {
  localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
}

function getRandomAvatarColor(): string {
  const colors = ['#F59E0B', '#D97706', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899'];
  return colors[Math.floor(Math.random() * colors.length)];
}

const DEFAULT_USER: User = {
  id: 'demo-user-id-001',
  fullName: 'Jasur Alimov',
  email: 'demo@lexcourt.uz',
  university: 'TDYU',
  course: 3,
  avatarColor: '#F59E0B',
  createdAt: new Date().toISOString()
};

export const authService = {
  async register(dto: RegisterDTO): Promise<User> {
    await ensureDemoUser();

    const fullName = dto.fullName?.trim() || "Jasur Alimov";
    const cleanEmail = (dto.email?.trim() || `user_${Date.now()}@lexcourt.uz`).toLowerCase();
    const university = dto.university || "TDYU";
    const course = typeof dto.course === 'string' && !isNaN(Number(dto.course)) ? Number(dto.course) : (dto.course || 3);
    const password = dto.password || "demo12345";

    const existingUsers = getStoredUsers();
    const found = existingUsers.find(u => u.user.email.toLowerCase() === cleanEmail);
    if (found) {
      localStorage.setItem(STORAGE_KEY_CURRENT_USER, JSON.stringify(found.user));
      return found.user;
    }

    const passwordHash = await hashPassword(password);
    const newUser: User = {
      id: 'usr_' + Date.now().toString(36) + Math.random().toString(36).substring(2, 7),
      fullName,
      email: cleanEmail,
      university,
      course,
      avatarColor: getRandomAvatarColor(),
      createdAt: new Date().toISOString()
    };

    // Fon rejimida Firestore ga sinxronizatsiya (agar ulangan bo'lsa)
    saveUserToFirestore(newUser, passwordHash).catch(() => {});

    // Lokal keshga saqlash
    existingUsers.push({ user: newUser, passwordHash });
    saveStoredUsers(existingUsers);
    localStorage.setItem(STORAGE_KEY_CURRENT_USER, JSON.stringify(newUser));

    return newUser;
  },

  async login(dto: LoginDTO): Promise<User> {
    await ensureDemoUser();

    const cleanEmail = (dto.email?.trim() || 'demo@lexcourt.uz').toLowerCase();
    const password = dto.password || 'demo12345';
    const passwordHash = await hashPassword(password);

    const users = getStoredUsers();
    const found = users.find(u => {
      const email = u.user.email.toLowerCase();
      if (email === cleanEmail) return true;
      if (cleanEmail === 'demo@lexcourt.uz' && (email === 'demo@suigeneris.uz' || email === 'demo@lecxourt.uz')) return true;
      return false;
    });

    if (found) {
      localStorage.setItem(STORAGE_KEY_CURRENT_USER, JSON.stringify(found.user));
      return found.user;
    }

    // Agar hisob topilmasa, darhol lokal foydalanuvchi ochiladi va kiriladi
    const displayName = cleanEmail.split('@')[0];
    const newUser: User = {
      id: 'usr_' + Date.now().toString(36),
      fullName: displayName.charAt(0).toUpperCase() + displayName.slice(1) || 'Jasur Alimov',
      email: cleanEmail,
      university: 'TDYU',
      course: 3,
      avatarColor: getRandomAvatarColor(),
      createdAt: new Date().toISOString()
    };
    users.push({ user: newUser, passwordHash });
    saveStoredUsers(users);
    localStorage.setItem(STORAGE_KEY_CURRENT_USER, JSON.stringify(newUser));
    return newUser;
  },

  logout(): void {
    localStorage.removeItem(STORAGE_KEY_CURRENT_USER);
  },

  getCurrentUser(): User | null {
    try {
      const data = localStorage.getItem(STORAGE_KEY_CURRENT_USER);
      if (data) return JSON.parse(data);
      // Agar kesh bo'sh bo'lsa — darhol demo foydalanuvchini keshga yozib beramiz
      localStorage.setItem(STORAGE_KEY_CURRENT_USER, JSON.stringify(DEFAULT_USER));
      return DEFAULT_USER;
    } catch {
      return DEFAULT_USER;
    }
  },

  async initDemoAccount(): Promise<void> {
    await ensureDemoUser();
  }
};
