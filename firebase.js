import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, query, where } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDd7IEwqhPUzRpuWbB8jW0yBcszXZr4Q",
  authDomain: "laviev2-b190b.firebaseapp.com",
  projectId: "laviev2-b190b",
  storageBucket: "laviev2-b190b.firebasestorage.app",
  messagingSenderId: "994717123835",
  appId: "1:994717123835:web:d66c5dc5d9412fc361dc5e"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export { collection, addDoc, getDocs, query, where };
