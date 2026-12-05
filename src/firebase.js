import { initializeApp } from 'firebase/app';
import { getDatabase, ref, get, set } from 'firebase/database';
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updatePassword,
  sendPasswordResetEmail
} from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBD3D2Cf6Dui-UbHFE3qeW-KLljkQxNnJE",
  authDomain: "alfin-portfolio-26653.firebaseapp.com",
  databaseURL: "https://alfin-portfolio-26653-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "alfin-portfolio-26653",
  storageBucket: "alfin-portfolio-26653.firebasestorage.app",
  messagingSenderId: "422953435167",
  appId: "1:422953435167:web:b4015bd5fe268f71d1552a"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const auth = getAuth(app);

// Reference to the portfolio data in the database
const dataRef = ref(database, 'portfolioData');

// Fetch portfolio data from Firebase
export async function fetchPortfolioData() {
  try {
    const snapshot = await get(dataRef);
    if (snapshot.exists()) {
      return snapshot.val();
    }
    return null;
  } catch (error) {
    console.error('Failed to fetch from Firebase:', error);
    return null;
  }
}

// Save portfolio data to Firebase (requires authenticated admin per RTDB rules)
export async function savePortfolioData(data) {
  try {
    await set(dataRef, {
      ...data,
      _synced: true
    });
    return { ok: true };
  } catch (error) {
    console.error('Failed to save to Firebase:', error);
    return { ok: false, error: error?.code || error?.message || 'Save failed' };
  }
}

// Sign in admin using Firebase Email/Password Authentication
export async function signInAdmin(email, password) {
  try {
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
    return { success: true, user: cred.user };
  } catch (error) {
    const code = error?.code || '';
    let message = 'Authentication failed. Check your email and password.';
    if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
      message = 'Invalid email or password.';
    } else if (code === 'auth/too-many-requests') {
      message = 'Too many failed attempts. Please wait a moment and try again.';
    } else if (code === 'auth/operation-not-allowed') {
      message = 'Email/Password sign-in is not enabled yet in Firebase Console → Authentication.';
    } else if (code === 'auth/invalid-email') {
      message = 'Please enter a valid email address.';
    }
    return { success: false, error: message };
  }
}

export async function logoutAdmin() {
  try {
    await signOut(auth);
  } catch (error) {
    console.error('Sign out error:', error);
  }
}

export function subscribeToAuthState(callback) {
  return onAuthStateChanged(auth, callback);
}

export async function changeAdminPassword(newPassword) {
  if (!auth.currentUser) {
    return { success: false, error: 'You must be signed in to change your password.' };
  }
  try {
    await updatePassword(auth.currentUser, newPassword);
    return { success: true };
  } catch (error) {
    if (error?.code === 'auth/requires-recent-login') {
      return { success: false, error: 'Please sign out and sign back in before changing your password.' };
    }
    return { success: false, error: error?.message || 'Could not update password.' };
  }
}

export async function sendAdminPasswordReset(email) {
  try {
    await sendPasswordResetEmail(auth, email.trim());
    return { success: true };
  } catch (error) {
    return { success: false, error: error?.message || 'Could not send password reset email.' };
  }
}

export { database, auth };
