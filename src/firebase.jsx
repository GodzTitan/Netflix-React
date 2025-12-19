
import { initializeApp } from "firebase/app";
import {
    createUserWithEmailAndPassword,
    getAuth,
    signInWithEmailAndPassword,
    signOut
} from "firebase/auth";
import {
    addDoc,
    collection,
    getFirestore
} from "firebase/firestore"
import { toast } from "react-toastify";


const firebaseConfig = {
    apiKey: "AIzaSyCm4gWkkqDOStCRBDNMX27uXAKYMppCPB0",
    authDomain: "netflix-clone-d5e04.firebaseapp.com",
    projectId: "netflix-clone-d5e04",
    storageBucket: "netflix-clone-d5e04.firebasestorage.app",
    messagingSenderId: "191077290848",
    appId: "1:191077290848:web:31c4d6d1dd64a9f6510405"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);


const signUp = async (name, email, password) => {
    try {
        const res = await
            createUserWithEmailAndPassword
                (auth,
                    email,
                    password);
        const user = res.user;
        await addDoc(collection(db, "user"), {
            uid: user.uid,
            name,
            authProvider: "local",
            email,
        });
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "))

    }
}

const login = async (email, password) => {
    try {
        await signInWithEmailAndPassword(auth, email, password)
    } catch (error) {
        console.log(error);
       toast.error(error.code.split('/')[1].split('-').join(" "))
    }
}


const logout = () => {
    signOut(auth);
}

export { auth, db, login, signUp, logout };