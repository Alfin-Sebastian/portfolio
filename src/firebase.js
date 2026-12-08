import { initializeApp } from 'firebase/app';
import { getDatabase, ref, get, set } from 'firebase/database';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.databaseURL);

let app = null;
let database = null;
let dataRef = null;

if (isFirebaseConfigured) {
  try {
    app = initializeApp(firebaseConfig);
    database = getDatabase(app);
    dataRef = ref(database, 'portfolioData');
  } catch (error) {
    console.warn('Firebase initialization skipped:', error);
    database = null;
    dataRef = null;
  }
}

const LOCAL_DATA_KEY = 'alfin_portfolio_local_data_v1';
const LOCAL_PASS_KEY = 'alfin_portfolio_local_pass_v1';

export async function fetchPortfolioData() {
  if (!database || !dataRef) {
    try {
      const cached = localStorage.getItem(LOCAL_DATA_KEY);
      return cached ? JSON.parse(cached) : null;
    } catch {
      return null;
    }
  }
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

export async function savePortfolioData(data) {
  if (!database || !dataRef) {
    try {
      localStorage.setItem(LOCAL_DATA_KEY, JSON.stringify({ ...data, _synced: false }));
      return { ok: true };
    } catch (error) {
      return { ok: false, error: error?.message || 'Local save failed' };
    }
  }
  try {
    await set(dataRef, {
      ...data,
      _synced: true
    });
    return { ok: true };
  } catch (error) {
    console.error('Failed to save to Firebase:', error);
    return { ok: false, error: error?.message || 'Save failed' };
  }
}

export async function savePasscode(passcode) {
  if (!database) {
    try {
      localStorage.setItem(LOCAL_PASS_KEY, passcode);
      return true;
    } catch {
      return false;
    }
  }
  try {
    await set(ref(database, 'adminPasscode'), passcode);
    return true;
  } catch (error) {
    console.error('Failed to save passcode:', error);
    return false;
  }
}

export async function fetchPasscode() {
  if (!database) {
    try {
      return localStorage.getItem(LOCAL_PASS_KEY);
    } catch {
      return null;
    }
  }
  try {
    const snapshot = await get(ref(database, 'adminPasscode'));
    if (snapshot.exists()) {
      return snapshot.val();
    }
    return null;
  } catch (error) {
    console.error('Failed to fetch passcode:', error);
    return null;
  }
}

export { database };
