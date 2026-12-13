import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
	apiKey: "AIzaSyCutR_ij1Suxw5ExDVn4nCY-hwiVJWT9xs",
	authDomain: "draft-app-970eb.firebaseapp.com",
	projectId: "draft-app-970eb",
	storageBucket: "draft-app-970eb.firebasestorage.app",
	messagingSenderId: "1064181033669",
	appId: "1:1064181033669:web:eccb422f23361e54299eac",
	measurementId: "G-3DPCMYP9XY",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);