// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, sendPasswordResetEmail, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { collection, doc, getDocs, getFirestore, query, setDoc, where } from "firebase/firestore";
import { toast } from "react-toastify";
const firebaseConfig = {
  apiKey: "AIzaSyAEXwbTehH0lJSda3K2IQlHbzWGAY7qM3s",
  authDomain: "chat-app-gs-8b6b1.firebaseapp.com",
  projectId: "chat-app-gs-8b6b1",
  storageBucket: "chat-app-gs-8b6b1.firebasestorage.app",
  messagingSenderId: "679252446738",
  appId: "1:679252446738:web:eedf945b2653fd5341d2cb",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async(username,email,password)=>{
    try {
        const res = await createUserWithEmailAndPassword(auth,email,password);
        const user = res.user;
        await setDoc(doc(db,"users",user.uid),{
            id:user.uid,
            username : username.toLowerCase(),
            email,
            name:"",
            avatar:"",
            bio:"Hey, There i am using chat app",
            lastSeen : Date.now()
        })
        await setDoc(doc(db,"chats",user.uid),{
            chatsData:[]
        })

    } catch (error) {
        console.error(error)
        toast.error(error.code.split("/")[1].split("-").join(" "));
    }
}
const login = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
    
  } catch (error) {
    console.error(error);
    toast.error(error.code.split('/')[1].split('-').join(' '));
  }
};
const logout = async () => {
    try {
        await signOut(auth);
    } catch (error) {
        console.error(error);
        toast.error(error.code.split("/")[1].split("-").join(" "));
    }
}
const resetPass = async (email) => {
  if(!email){
    toast.error("Enter your email");
    return null;
  }
  try {
    const userRef = collection(db,'users');
    const q = query(userRef,where("email","==",email));
    const querySnap = await getDocs(q);
    if(!querySnap.empty){
      await sendPasswordResetEmail(auth,email);
      toast.success("Reset email sent")
    }
    else{
      toast.error("email doesn't Exists")
    }

  } catch (error) {
    console.error(error);
    toast.error(error.message)
    
  }
}
 export {signup, login, logout, auth, db,resetPass};