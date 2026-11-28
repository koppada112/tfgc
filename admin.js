import { auth } from "./firebase.js";

import {
    signInWithEmailAndPassword,
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";


/* AUTHORIZED ADMINS */

const adminEmails = [
    "koppadapersonal@gmail.com",
    "koppadaravanamma@gmail.com"
];


/* LOGIN FORM */

const adminLoginForm =
    document.getElementById("adminLoginForm");


adminLoginForm.addEventListener(
    "submit",
    async (event) => {

        event.preventDefault();

        const email =
            document.getElementById("adminEmail")
            .value
            .trim()
            .toLowerCase();

        const password =
            document.getElementById("adminPassword")
            .value;


        try {

            /* FIREBASE LOGIN */

            const userCredential =
                await signInWithEmailAndPassword(
                    auth,
                    email,
                    password
                );


            /* CHECK ADMIN EMAIL */

            if (adminEmails.includes(email)) {

                alert("Admin Login Successful! 🔐");

                window.location.href =
                    "dashboard.html";

            }

            else {

                alert(
                    "Access Denied! You are not an authorized administrator."
                );

                await signOut(auth);

            }

        }

        catch (error) {

            alert(error.message);

            console.error(error);

        }

    }
);