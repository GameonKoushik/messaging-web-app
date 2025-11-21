import firebase from "firebase"

const firebaseApp = firebase.initializeApp(
    {
        apiKey: "AIzaSyBSrf5kTkvAEkMx0iU74YmVOUa5NpZqWlA",
        authDomain: "messenger-app-fb7a9.firebaseapp.com",
        projectId: "messenger-app-fb7a9",
        storageBucket: "messenger-app-fb7a9.firebasestorage.app",
        messagingSenderId: "395525525241",
        appId: "1:395525525241:web:9927abf65c7bd8a2aadc28",
        measurementId: "G-XSP2SSWM1J"
    }

);

const db = firebaseApp.firestore();

export { db };
