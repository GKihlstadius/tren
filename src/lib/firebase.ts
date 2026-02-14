import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile, onAuthStateChanged, type User } from 'firebase/auth';
import { getFirestore, collection, doc, setDoc, getDoc, getDocs, query, where, orderBy, limit, addDoc, updateDoc, Timestamp, type DocumentData } from 'firebase/firestore';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export { Timestamp };

// Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'your-api-key',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'your-auth-domain',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'your-project-id',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'your-storage-bucket',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || 'your-sender-id',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || 'your-app-id'
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
// Configure Google Auth Provider
export const googleProvider = new GoogleAuthProvider();
googleProvider.addScope('profile');
googleProvider.addScope('email');
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

// Auth functions
export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    // Create/update user profile in Firestore
    const user = result.user;
    await createUserProfile(user.uid, {
      displayName: user.displayName || '',
      email: user.email || '',
      photoURL: user.photoURL || '',
      createdAt: Timestamp.now(),
      stats: {
        totalWorkouts: 0,
        totalVolume: 0,
        streakDays: 0,
        currentStreak: 0
      }
    });
    return { user: result.user, error: null };
  } catch (error: any) {
    // Handle specific errors
    if (error.code === 'auth/popup-closed-by-user') {
      return { user: null, error: 'Inloggning avbröts' };
    }
    if (error.code === 'auth/popup-blocked') {
      return { user: null, error: 'Popup blockerades. Tillåt popup-fönster för denna sida.' };
    }
    if (error.code === 'auth/account-exists-with-different-credential') {
      return { user: null, error: 'Ett konto med denna e-post finns redan med en annan inloggningsmetod.' };
    }
    return { user: null, error: error.message };
  }
};

export const signUpWithEmail = async (email: string, password: string, displayName: string) => {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(result.user, { displayName });
    // Create user document in Firestore
    await createUserProfile(result.user.uid, {
      displayName,
      email,
      createdAt: Timestamp.now(),
      stats: {
        totalWorkouts: 0,
        totalVolume: 0,
        streakDays: 0,
        currentStreak: 0
      }
    });
    return { user: result.user, error: null };
  } catch (error: any) {
    return { user: null, error: error.message };
  }
};

export const signInWithEmail = async (email: string, password: string) => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    return { user: result.user, error: null };
  } catch (error: any) {
    return { user: null, error: error.message };
  }
};

export const logOut = async () => {
  try {
    await signOut(auth);
    return { error: null };
  } catch (error: any) {
    return { error: error.message };
  }
};

export const getCurrentUser = (): User | null => {
  return auth.currentUser;
};

export const onAuthChange = (callback: (user: User | null) => void) => {
  return onAuthStateChanged(auth, callback);
};

// Firestore functions
export const createUserProfile = async (userId: string, data: DocumentData) => {
  try {
    await setDoc(doc(db, 'users', userId), data, { merge: true });
    return { error: null };
  } catch (error: any) {
    return { error: error.message };
  }
};

export const getUserProfile = async (userId: string) => {
  try {
    const docSnap = await getDoc(doc(db, 'users', userId));
    if (docSnap.exists()) {
      return { data: docSnap.data(), error: null };
    }
    return { data: null, error: 'User not found' };
  } catch (error: any) {
    return { data: null, error: error.message };
  }
};

// Workout Log functions
export type TimestampType = ReturnType<typeof Timestamp.now>;

export interface WorkoutLog {
  id?: string;
  userId: string;
  programId: string;
  programName: string;
  dayName: string;
  date: TimestampType;
  exercises: {
    name: string;
    sets: number;
    reps: number[];
    weight: number[];
    completed: boolean;
  }[];
  duration: number; // in minutes
  notes?: string;
}

export const addWorkoutLog = async (userId: string, log: Omit<WorkoutLog, 'id' | 'userId'>) => {
  try {
    const workoutData = {
      ...log,
      userId,
      createdAt: Timestamp.now()
    };
    const docRef = await addDoc(collection(db, 'users', userId, 'workoutLogs'), workoutData);
    
    // Update user stats
    await updateUserStats(userId, {
      totalWorkouts: 1,
      lastWorkout: Timestamp.now()
    });
    
    return { id: docRef.id, error: null };
  } catch (error: any) {
    return { id: null, error: error.message };
  }
};

export const getWorkoutLogs = async (userId: string, limit_count: number = 50) => {
  try {
    const q = query(
      collection(db, 'users', userId, 'workoutLogs'),
      orderBy('date', 'desc'),
      limit(limit_count)
    );
    const querySnapshot = await getDocs(q);
    const logs: WorkoutLog[] = [];
    querySnapshot.forEach((doc: { id: string; data: () => any }) => {
      logs.push({ id: doc.id, ...doc.data() } as WorkoutLog);
    });
    return { logs, error: null };
  } catch (error: any) {
    return { logs: [], error: error.message };
  }
};

export const getWorkoutLogsByDateRange = async (userId: string, startDate: Date, endDate: Date) => {
  try {
    const q = query(
      collection(db, 'users', userId, 'workoutLogs'),
      where('date', '>=', Timestamp.fromDate(startDate)),
      where('date', '<=', Timestamp.fromDate(endDate)),
      orderBy('date', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const logs: WorkoutLog[] = [];
    querySnapshot.forEach((doc: { id: string; data: () => any }) => {
      logs.push({ id: doc.id, ...doc.data() } as WorkoutLog);
    });
    return { logs, error: null };
  } catch (error: any) {
    return { logs: [], error: error.message };
  }
};

// User Stats functions
export const updateUserStats = async (userId: string, updates: Partial<DocumentData>) => {
  try {
    const userRef = doc(db, 'users', userId);
    const userSnap = await getDoc(userRef);
    
    if (userSnap.exists()) {
      const userData = userSnap.data() || {};
      const currentStats = userData.stats || {};
      await updateDoc(userRef, {
        stats: {
          ...currentStats,
          ...updates,
          totalWorkouts: (currentStats.totalWorkouts || 0) + (updates.totalWorkouts || 0)
        }
      });
    }
    return { error: null };
  } catch (error: any) {
    return { error: error.message };
  }
};

// Active Program functions
export interface ActiveProgram {
  programId: string;
  programName: string;
  startDate: TimestampType;
  currentWeek: number;
  completedDays: string[];
}

export const setActiveProgram = async (userId: string, program: ActiveProgram) => {
  try {
    await setDoc(doc(db, 'users', userId, 'settings', 'activeProgram'), program);
    return { error: null };
  } catch (error: any) {
    return { error: error.message };
  }
};

export const getActiveProgram = async (userId: string) => {
  try {
    const docSnap = await getDoc(doc(db, 'users', userId, 'settings', 'activeProgram'));
    if (docSnap.exists()) {
      return { data: docSnap.data() as ActiveProgram, error: null };
    }
    return { data: null, error: null };
  } catch (error: any) {
    return { data: null, error: error.message };
  }
};

// Progress Photos functions
export interface ProgressPhoto {
  id?: string;
  date: TimestampType;
  type: 'front' | 'back' | 'side' | 'other';
  url: string;
  notes?: string;
}

export const uploadProgressPhoto = async (userId: string, file: File, type: ProgressPhoto['type']) => {
  try {
    const storageRef = ref(storage, `users/${userId}/progress/${Date.now()}_${type}.jpg`);
    await uploadBytes(storageRef, file);
    const url = await getDownloadURL(storageRef);
    
    const photoData: Omit<ProgressPhoto, 'id'> = {
      date: Timestamp.now(),
      type,
      url,
      notes: ''
    };
    
    const docRef = await addDoc(collection(db, 'users', userId, 'progressPhotos'), photoData);
    return { id: docRef.id, url, error: null };
  } catch (error: any) {
    return { id: null, url: null, error: error.message };
  }
};

export const getProgressPhotos = async (userId: string) => {
  try {
    const q = query(
      collection(db, 'users', userId, 'progressPhotos'),
      orderBy('date', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const photos: ProgressPhoto[] = [];
    querySnapshot.forEach((doc: { id: string; data: () => any }) => {
      photos.push({ id: doc.id, ...doc.data() } as ProgressPhoto);
    });
    return { photos, error: null };
  } catch (error: any) {
    return { photos: [], error: error.message };
  }
};

// Sleep Tracking functions
export interface SleepLog {
  id?: string;
  date: TimestampType;
  bedTime: string;
  wakeTime: string;
  duration: number; // in hours
  quality: 1 | 2 | 3 | 4 | 5;
  notes?: string;
}

export const addSleepLog = async (userId: string, log: Omit<SleepLog, 'id'>) => {
  try {
    const docRef = await addDoc(collection(db, 'users', userId, 'sleepLogs'), log);
    return { id: docRef.id, error: null };
  } catch (error: any) {
    return { id: null, error: error.message };
  }
};

export const getSleepLogs = async (userId: string, days: number = 30) => {
  try {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    
    const q = query(
      collection(db, 'users', userId, 'sleepLogs'),
      where('date', '>=', Timestamp.fromDate(startDate)),
      orderBy('date', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const logs: SleepLog[] = [];
    querySnapshot.forEach((doc: { id: string; data: () => any }) => {
      logs.push({ id: doc.id, ...doc.data() } as SleepLog);
    });
    return { logs, error: null };
  } catch (error: any) {
    return { logs: [], error: error.message };
  }
};

// Nutrition functions
export interface MealLog {
  id?: string;
  date: TimestampType;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  imageUrl?: string;
}

export const addMealLog = async (userId: string, meal: Omit<MealLog, 'id'>) => {
  try {
    const docRef = await addDoc(collection(db, 'users', userId, 'meals'), meal);
    return { id: docRef.id, error: null };
  } catch (error: any) {
    return { id: null, error: error.message };
  }
};

export const getMealLogs = async (userId: string, date: Date) => {
  try {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);
    
    const q = query(
      collection(db, 'users', userId, 'meals'),
      where('date', '>=', Timestamp.fromDate(startOfDay)),
      where('date', '<=', Timestamp.fromDate(endOfDay)),
      orderBy('date', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const meals: MealLog[] = [];
    querySnapshot.forEach((doc: { id: string; data: () => any }) => {
      meals.push({ id: doc.id, ...doc.data() } as MealLog);
    });
    return { meals, error: null };
  } catch (error: any) {
    return { meals: [], error: error.message };
  }
};

// Social functions
export interface Friend {
  id: string;
  displayName: string;
  photoURL?: string;
  stats: {
    totalWorkouts: number;
  };
}

export const searchUserByEmail = async (email: string) => {
  try {
    const q = query(collection(db, 'users'), where('email', '==', email), limit(1));
    const querySnapshot = await getDocs(q);
    if (!querySnapshot.empty) {
      const user = querySnapshot.docs[0];
      return { user: { id: user.id, ...user.data() }, error: null };
    }
    return { user: null, error: 'User not found' };
  } catch (error: any) {
    return { user: null, error: error.message };
  }
};

export const addFriend = async (userId: string, friendId: string) => {
  try {
    await setDoc(doc(db, 'users', userId, 'friends', friendId), {
      addedAt: Timestamp.now()
    });
    return { error: null };
  } catch (error: any) {
    return { error: error.message };
  }
};

export const getFriends = async (userId: string) => {
  try {
    const querySnapshot = await getDocs(collection(db, 'users', userId, 'friends'));
    const friendIds = querySnapshot.docs.map((doc: { id: string }) => doc.id);
    
    const friends: Friend[] = [];
    for (const friendId of friendIds) {
      const friendData = await getUserProfile(friendId);
      if (friendData.data) {
        friends.push({
          id: friendId,
          displayName: friendData.data.displayName,
          photoURL: friendData.data.photoURL,
          stats: friendData.data.stats || { totalWorkouts: 0 }
        });
      }
    }
    return { friends, error: null };
  } catch (error: any) {
    return { friends: [], error: error.message };
  }
};

// Social Posts
export interface SocialPost {
  id?: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  type: 'workout' | 'achievement' | 'progress' | 'milestone';
  content: string;
  image?: string;
  likes: number;
  likedBy: string[];
  commentCount: number;
  createdAt: TimestampType;
}

export const addSocialPost = async (post: Omit<SocialPost, 'id' | 'likes' | 'likedBy' | 'commentCount' | 'createdAt'>) => {
  try {
    const postData = {
      ...post,
      likes: 0,
      likedBy: [],
      commentCount: 0,
      createdAt: Timestamp.now()
    };
    const docRef = await addDoc(collection(db, 'socialPosts'), postData);
    return { id: docRef.id, error: null };
  } catch (error: any) {
    return { id: null, error: error.message };
  }
};

export const getSocialPosts = async (limit_count: number = 20) => {
  try {
    const q = query(
      collection(db, 'socialPosts'),
      orderBy('createdAt', 'desc'),
      limit(limit_count)
    );
    const querySnapshot = await getDocs(q);
    const posts: SocialPost[] = [];
    querySnapshot.forEach((docSnapshot: { id: string; data: () => any }) => {
      posts.push({ id: docSnapshot.id, ...docSnapshot.data() } as SocialPost);
    });
    return { posts, error: null };
  } catch (error: any) {
    return { posts: [], error: error.message };
  }
};

export const likeSocialPost = async (postId: string, userId: string) => {
  try {
    const postRef = doc(db, 'socialPosts', postId);
    const postSnap = await getDoc(postRef);
    
    if (!postSnap.exists()) {
      return { error: 'Post not found' };
    }
    
    const postData = postSnap.data() as SocialPost;
    const likedBy = postData.likedBy || [];
    
    if (likedBy.includes(userId)) {
      // Unlike - remove user from likedBy
      await updateDoc(postRef, {
        likes: Math.max(0, (postData.likes || 0) - 1),
        likedBy: likedBy.filter((id: string) => id !== userId)
      });
    } else {
      // Like - add user to likedBy
      await updateDoc(postRef, {
        likes: (postData.likes || 0) + 1,
        likedBy: [...likedBy, userId]
      });
    }
    
    return { error: null };
  } catch (error: any) {
    return { error: error.message };
  }
};

export default app;
