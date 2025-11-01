/**
 * Firebase Configuration for Kiosk App
 * Used for App Distribution and analytics
 */

// Firebase configuration - extracted from your google-services.json
const firebaseConfig = {
  apiKey: "AIzaSyDIghmlJGfD75A55OiD8nmEMaSloNFdbpM",
  authDomain: "doomsday-content.firebaseapp.com",
  projectId: "doomsday-content",
  storageBucket: "doomsday-content.firebasestorage.app",
  messagingSenderId: "1028976833455",
  appId: "1:1028976833455:android:cdc2a698413314000eb55a"
};

export const initializeFirebase = () => {
  try {
    console.log('Firebase configuration ready for setup');
    console.log('Please replace the placeholder values with your actual Firebase config');
    return true;
  } catch (error) {
    console.error('Firebase initialization error:', error);
    return false;
  }
};

export default firebaseConfig;