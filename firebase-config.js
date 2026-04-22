import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-auth.js"
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-database.js"


const firebaseConfig = {
//  add the config file code from firebase console
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const db = getDatabase(app)