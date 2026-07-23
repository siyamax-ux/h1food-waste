import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  signInWithPopup, 
  GoogleAuthProvider,
  sendPasswordResetEmail
} from 'firebase/auth';

// Use environment variables if available, otherwise use dummy strings
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "mock-api-key-ai-food-waste",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "mock-domain.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "mock-project-id",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "mock-bucket.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "0000000000",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:0000000000:web:00000000"
};

// Check if credentials are mock
const isMock = firebaseConfig.apiKey.startsWith("mock-api-key");

let app;
let auth;

if (!isMock) {
  try {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    auth = getAuth(app);
  } catch (error) {
    console.warn("Firebase initialization failed, falling back to mock mode:", error);
    auth = null;
  }
}

// Mock auth interface for sandbox demonstration
const mockAuth = {
  currentUser: null,
  onAuthStateChanged: (callback) => {
    // Return unsubscribe mock
    return () => {};
  }
};

export const firebaseSignIn = async (email, password) => {
  if (isMock || !auth) {
    console.log("Mock Login successful for:", email);
    return {
      user: {
        uid: "mock-user-123",
        email,
        displayName: email.split('@')[0],
        photoURL: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
      }
    };
  }
  return signInWithEmailAndPassword(auth, email, password);
};

export const firebaseRegister = async (email, password, displayName) => {
  if (isMock || !auth) {
    console.log("Mock Registration successful for:", email);
    return {
      user: {
        uid: "mock-user-123",
        email,
        displayName: displayName || email.split('@')[0],
        photoURL: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
      }
    };
  }
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  // In real firebase, we would updateProfile here
  return credential;
};

export const firebaseGoogleSignIn = async () => {
  if (isMock || !auth) {
    console.log("Mock Google Login successful");
    return {
      user: {
        uid: "mock-google-user",
        email: "google.user@example.com",
        displayName: "Eco Warrior",
        photoURL: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80"
      }
    };
  }
  const provider = new GoogleAuthProvider();
  return signInWithPopup(auth, provider);
};

export const firebaseSignOut = async () => {
  if (isMock || !auth) {
    console.log("Mock Sign Out");
    return;
  }
  return signOut(auth);
};

export const firebaseResetPassword = async (email) => {
  if (isMock || !auth) {
    console.log("Mock Reset password sent to:", email);
    return;
  }
  return sendPasswordResetEmail(auth, email);
};

export { auth };
export default app;
