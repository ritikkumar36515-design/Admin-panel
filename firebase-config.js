// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAN3bInQKlceNWnmNWUpP_FdKkgZwU5Rc0",
  authDomain: "xlz-trader.firebaseapp.com",
  databaseURL: "https://xlz-trader-default-rtdb.firebaseio.com",
  projectId: "xlz-trader",
  storageBucket: "xlz-trader.firebasestorage.app",
  messagingSenderId: "346369697288",
  appId: "1:346369697288:web:4031aae1f575091fe093bd",
  measurementId: "G-CDNB3T15VT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };