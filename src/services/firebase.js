import { getStorage } from "firebase/storage";
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDAi09R6s1r0sZ7x-HqLS-zqC-9H5qxg_I",

  authDomain: "community-hero-ai-fd402.firebaseapp.com",

  projectId: "community-hero-ai-fd402",

  storageBucket: "community-hero-ai-fd402.firebasestorage.app",

  messagingSenderId: "957282477894",

  appId: "1:957282477894:web:44fd3853cdd408e42de747",

  measurementId: "G-GKYSB8GWSS" 
 
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export { db }; 
export const storage = getStorage(app); 