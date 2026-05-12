import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyA2E0B-iKifWJUWir5m2ZTX-i3WpjRYFIY",
  authDomain: "wsa-2026-test.firebaseapp.com",
  projectId: "wsa-2026-test",
  storageBucket: "wsa-2026-test.firebasestorage.app",
  messagingSenderId: "275170855925",
  appId: "1:275170855925:web:6a571c8bbd1a48a1ef6ebc"
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});