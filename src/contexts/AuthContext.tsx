import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { User } from 'firebase/auth';
import { onAuthChange, getUserProfile, getActiveProgram, type ActiveProgram } from '@/lib/firebase';

interface UserStats {
  totalWorkouts: number;
  totalVolume: number;
  streakDays: number;
  currentStreak: number;
  lastWorkout?: Date;
}

interface UserProfile {
  displayName: string;
  email: string;
  photoURL?: string;
  stats: UserStats;
  activeProgram?: ActiveProgram;
}

interface AuthContextType {
  user: User | null;
  userProfile: UserProfile | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  refreshUserProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// DEV MODE: Auto-login för utveckling
const DEV_MODE = import.meta.env.DEV;
const DEV_USER = DEV_MODE ? {
  uid: 'dev-user-123',
  displayName: 'Dev User',
  email: 'dev@example.com',
  photoURL: null,
} as User : null;

const DEV_PROFILE = DEV_MODE ? {
  displayName: 'Dev User',
  email: 'dev@example.com',
  photoURL: undefined,
  stats: {
    totalWorkouts: 12,
    totalVolume: 15000,
    streakDays: 3,
    currentStreak: 3,
    lastWorkout: new Date(),
  },
  activeProgram: undefined,
} : null;

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(DEV_USER);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(DEV_PROFILE);
  const [isLoading, setIsLoading] = useState(!DEV_MODE);

  const fetchUserProfile = async (userId: string) => {
    const [profileResult, programResult] = await Promise.all([
      getUserProfile(userId),
      getActiveProgram(userId)
    ]);
    const { data, error } = profileResult;
    if (data && !error) {
      setUserProfile({
        displayName: data.displayName,
        email: data.email,
        photoURL: data.photoURL,
        stats: data.stats || {
          totalWorkouts: 0,
          totalVolume: 0,
          streakDays: 0,
          currentStreak: 0
        },
        activeProgram: programResult.data || data.activeProgram
      });
    }
  };

  const refreshUserProfile = async () => {
    if (user) {
      await fetchUserProfile(user.uid);
    }
  };

  useEffect(() => {
    // I dev mode, hoppa över Firebase auth check
    if (DEV_MODE) {
      setIsLoading(false);
      return () => {};
    }
    
    const unsubscribe = onAuthChange(async (firebaseUser) => {
      setUser(firebaseUser);
      
      if (firebaseUser) {
        await fetchUserProfile(firebaseUser.uid);
      } else {
        setUserProfile(null);
      }
      
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{
      user,
      userProfile,
      isLoading,
      isAuthenticated: !!user,
      refreshUserProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
