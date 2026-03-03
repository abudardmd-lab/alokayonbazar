import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, FacebookAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBOIggQ4xp8MuNXbmAvlmU7CGAcFVKfe8g",
  authDomain: "alokayon-bazar.firebaseapp.com",
  databaseURL: "https://alokayon-bazar-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "alokayon-bazar",
  storageBucket: "alokayon-bazar.firebasestorage.app",
  messagingSenderId: "360595208882",
  appId: "1:360595208882:web:08c19fa05aedbbebeda7ab",
  measurementId: "G-YWTENYSQPP"
};

// Initialize Firebase only if config is provided
const app = firebaseConfig.apiKey ? initializeApp(firebaseConfig) : null;
export const auth = app ? getAuth(app) : null;
export const googleProvider = new GoogleAuthProvider();
export const facebookProvider = new FacebookAuthProvider();
