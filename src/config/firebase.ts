import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyAVYBc8catSV7ThNh5ovrJDYnxYpDGLx-o",
  authDomain: "app-let-s-speak.firebaseapp.com",
  projectId: "app-let-s-speak",
  storageBucket: "app-let-s-speak.firebasestorage.app",
  messagingSenderId: "525430610323",
  appId: "1:525430610323:web:7da2e5a38f4f67193b3066",
  measurementId: "G-BM98Q8KWB3"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;