// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCM8hpFPMX6Qsy3f2nv0A2U2GCRii564Q8", // 이 값은 실제 API 키로 대체해야 합니다.
  authDomain: "oneday7-1f3ee.firebaseapp.com",
  projectId: "oneday7-1f3ee",
  storageBucket: "oneday7-1f3ee.firebasestorage.app",
  messagingSenderId: "23421543485",
  appId: "1:23421543485:web:41da19f9964773e4d5b654",
  measurementId: "G-GFLHD505L0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { app, analytics };
