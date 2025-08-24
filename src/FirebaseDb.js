import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth"
//import {getFireStore} from "firebase/firestore"
import {getStorage} from "firebase/storage"

import {getFirestore} from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyBAiRR6iFJSsD0GaOicW98eEXQ1tAieiS4",
  authDomain: "multimart-2d781.firebaseapp.com",
  projectId: "multimart-2d781",
  storageBucket: "multimart-2d781.appspot.com",
  messagingSenderId: "345724762672",
  appId: "1:345724762672:web:318d0175f34938d1fdcbf5"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app)
export const storage = getStorage(app)

export default app;


