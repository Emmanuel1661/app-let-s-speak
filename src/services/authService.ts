import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User as FirebaseUser
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import type { User } from '../types/user';

export const mapFirebaseUser = async (firebaseUser: FirebaseUser): Promise<User | null> => {
  if (!firebaseUser.email) return null;

  const userDocRef = doc(db, 'users', firebaseUser.uid);
  const userDoc = await getDoc(userDocRef);

  if (userDoc.exists()) {
    const data = userDoc.data();
    return {
      uid: firebaseUser.uid,
      email: firebaseUser.email,
      displayName: firebaseUser.displayName || data.displayName || 'Usuario',
      photoURL: firebaseUser.photoURL || data.photoURL,
      level: data.level || null,
      xp: data.xp || 0,
      streak: data.streak || 0,
      createdAt: data.createdAt?.toDate() || new Date(),
      lastLoginAt: new Date(),
      diagnosticTestCompleted: data.diagnosticTestCompleted || false
    };
  }

  return null;
};

export const registerUser = async (
  email: string,
  password: string,
  displayName: string
): Promise<User> => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(userCredential.user, { displayName });

  const userData = {
    email,
    displayName,
    level: null,
    xp: 0,
    streak: 0,
    createdAt: serverTimestamp(),
    lastLoginAt: serverTimestamp(),
    diagnosticTestCompleted: false
  };

  await setDoc(doc(db, 'users', userCredential.user.uid), userData);

  return {
    uid: userCredential.user.uid,
    email,
    displayName,
    level: null,
    xp: 0,
    streak: 0,
    createdAt: new Date(),
    lastLoginAt: new Date(),
    diagnosticTestCompleted: false
  };
};

export const loginUser = async (email: string, password: string): Promise<User> => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  const user = await mapFirebaseUser(userCredential.user);
  
  if (!user) throw new Error('Error al cargar datos del usuario');

  await setDoc(
    doc(db, 'users', userCredential.user.uid),
    { lastLoginAt: serverTimestamp() },
    { merge: true }
  );

  return user;
};

export const logoutUser = async (): Promise<void> => {
  await signOut(auth);
};