export type UserLevel = 'A1' | 'A2' | 'B1' | 'B2';

export interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  level: UserLevel | null;
  xp: number;
  streak: number;
  createdAt: Date;
  lastLoginAt: Date;
  diagnosticTestCompleted: boolean;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise;
  register: (email: string, password: string, displayName: string) => Promise;
  logout: () => Promise;
  loginWithGoogle: () => Promise;
}