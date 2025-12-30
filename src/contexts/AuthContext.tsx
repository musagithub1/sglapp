'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  User as FirebaseUser,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut as firebaseSignOut,
  sendPasswordResetEmail,
  updateProfile,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { User, UserRole } from '@/types';
import { generateReferralCode, formatUsername } from '@/lib/utils';

interface AuthContextType {
  firebaseUser: FirebaseUser | null;
  user: User | null;
  loading: boolean;
  error: string | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, userData: Partial<User>) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateUserProfile: (data: Partial<User>) => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch user data from Firestore
  const fetchUserData = async (uid: string): Promise<User | null> => {
    try {
      const userDoc = await getDoc(doc(db, 'users', uid));
      if (userDoc.exists()) {
        const data = userDoc.data();
        return {
          ...data,
          id: uid,
          dateOfBirth: data.dateOfBirth?.toDate() || new Date(),
          createdAt: data.createdAt?.toDate() || new Date(),
          updatedAt: data.updatedAt?.toDate() || new Date(),
        } as User;
      }
      return null;
    } catch (err) {
      console.error('Error fetching user data:', err);
      return null;
    }
  };

  // Listen to auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setFirebaseUser(firebaseUser);
      
      if (firebaseUser) {
        const userData = await fetchUserData(firebaseUser.uid);
        setUser(userData);
      } else {
        setUser(null);
      }
      
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Sign in with email and password
  const signIn = async (email: string, password: string) => {
    try {
      setError(null);
      setLoading(true);
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to sign in';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Sign up with email and password
  const signUp = async (email: string, password: string, userData: Partial<User>) => {
    try {
      setError(null);
      setLoading(true);
      
      const { user: newFirebaseUser } = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      // Update Firebase profile
      if (userData.username) {
        await updateProfile(newFirebaseUser, {
          displayName: userData.username,
          photoURL: userData.photoURL || null,
        });
      }

      // Create user document in Firestore
      const username = formatUsername(userData.username || `user_${newFirebaseUser.uid.slice(0, 8)}`);
      const newUser: Omit<User, 'id'> = {
        username,
        email: newFirebaseUser.email || email,
        gender: userData.gender || 'prefer_not_to_say',
        dateOfBirth: userData.dateOfBirth || new Date(),
        location: userData.location || {
          city: '',
          state: '',
          country: '',
          postalCode: '',
        },
        phone: userData.phone || '',
        photoURL: userData.photoURL || '',
        role: 'user' as UserRole,
        referralCode: generateReferralCode(username),
        referredBy: userData.referredBy,
        totalPoints: 0,
        totalCards: 0,
        balance: 0,
        language: userData.language || 'en',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      await setDoc(doc(db, 'users', newFirebaseUser.uid), {
        ...newUser,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      setUser({ ...newUser, id: newFirebaseUser.uid });
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create account';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Sign in with Google
  const signInWithGoogle = async () => {
    try {
      setError(null);
      setLoading(true);
      
      const provider = new GoogleAuthProvider();
      const { user: googleUser } = await signInWithPopup(auth, provider);

      // Check if user exists in Firestore
      const existingUser = await fetchUserData(googleUser.uid);
      
      if (!existingUser) {
        // Create new user document
        const username = formatUsername(`user_${googleUser.uid.slice(0, 8)}`);
        const newUser: Omit<User, 'id'> = {
          username,
          email: googleUser.email || '',
          gender: 'prefer_not_to_say',
          dateOfBirth: new Date(),
          location: {
            city: '',
            state: '',
            country: '',
            postalCode: '',
          },
          phone: googleUser.phoneNumber || '',
          photoURL: googleUser.photoURL || '',
          role: 'user',
          referralCode: generateReferralCode(username),
          totalPoints: 0,
          totalCards: 0,
          balance: 0,
          language: 'en',
          createdAt: new Date(),
          updatedAt: new Date(),
        };

        await setDoc(doc(db, 'users', googleUser.uid), {
          ...newUser,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        setUser({ ...newUser, id: googleUser.uid });
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to sign in with Google';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Sign out
  const signOut = async () => {
    try {
      setError(null);
      await firebaseSignOut(auth);
      setUser(null);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to sign out';
      setError(errorMessage);
      throw err;
    }
  };

  // Reset password
  const resetPassword = async (email: string) => {
    try {
      setError(null);
      await sendPasswordResetEmail(auth, email);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to send reset email';
      setError(errorMessage);
      throw err;
    }
  };

  // Update user profile
  const updateUserProfile = async (data: Partial<User>) => {
    if (!firebaseUser || !user) return;

    try {
      setError(null);
      
      await updateDoc(doc(db, 'users', firebaseUser.uid), {
        ...data,
        updatedAt: serverTimestamp(),
      });

      // Update local state
      setUser({ ...user, ...data, updatedAt: new Date() });

      // Update Firebase profile if needed
      if (data.username || data.photoURL) {
        await updateProfile(firebaseUser, {
          displayName: data.username || firebaseUser.displayName,
          photoURL: data.photoURL || firebaseUser.photoURL,
        });
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update profile';
      setError(errorMessage);
      throw err;
    }
  };

  // Clear error
  const clearError = () => setError(null);

  const value: AuthContextType = {
    firebaseUser,
    user,
    loading,
    error,
    signIn,
    signUp,
    signInWithGoogle,
    signOut,
    resetPassword,
    updateUserProfile,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
