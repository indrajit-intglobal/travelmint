"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { User as FirebaseUser } from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';

interface UserProfile {
  email: string;
  displayName: string;
  role: 'user' | 'admin';
  createdAt: number;
  updatedAt: number;
}

interface AuthContextType {
  user: FirebaseUser | null;
  profile: UserProfile | null;
  loading: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType>({ user: null, profile: null, loading: true, isAdmin: false });

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        // Fetch or create user profile in Firestore
        const userRef = doc(db, 'users', firebaseUser.uid);
        try {
          const docSnap = await getDoc(userRef);
          if (docSnap.exists()) {
            const existingProfile = docSnap.data() as UserProfile;
            
            // Auto-upgrade if the user's email matches the master admin but they got stuck as 'user'
            if (existingProfile.role === 'user' && firebaseUser.email?.toLowerCase() === 'indrajitghosh449@gmail.com'.toLowerCase()) {
               await updateDoc(userRef, { role: 'admin', updatedAt: Date.now() });
               setProfile({ ...existingProfile, role: 'admin', updatedAt: Date.now() });
            } else {
               setProfile(existingProfile);
            }
          } else {
            // Determine role. If email is IndrajitGhosh449@gmail.com, make admin.
            const role = firebaseUser.email?.toLowerCase() === 'indrajitghosh449@gmail.com'.toLowerCase() ? 'admin' : 'user';
            
            const newProfile: UserProfile = {
              email: firebaseUser.email || '',
              displayName: firebaseUser.displayName || '',
              role,
              createdAt: Date.now(),
              updatedAt: Date.now()
            };
            await setDoc(userRef, newProfile);
            setProfile(newProfile);
          }
        } catch (error) {
          console.error("Error fetching/creating user profile:", error);
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, profile, loading, isAdmin: profile?.role === 'admin' }}>
      {children}
    </AuthContext.Provider>
  );
};
