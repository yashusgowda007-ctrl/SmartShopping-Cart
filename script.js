
import { db, auth } from "./firebase.js";

import {
    collection,
    addDoc,
    updateDoc,
    doc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

import {
    signInAnonymously
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const customerForm = document.getElementById("customerForm");
const budgetForm = document.getElementById("budgetForm");

let currentCustomerID = "";
let currentCustomerDocID = "";

// CUSTOMER REGISTRATION
customerForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();

    currentCustomerID = "CUS" + Date.now();

    try {

        if (!auth.currentUser) {
            await signInAnonymously(auth);
        }

        const customerRef = await addDoc(collection(db, "customers"), {
            customerID: currentCustomerID,
            name: name,
            phone: phone,
            createdAt: serverTimestamp()
        });

        currentCustomerDocID = customerRef.id;

        document.getElementById("result").innerText =
            "Registration Successful!";

        document.getElementById("customerID").innerText =
            "Your Customer ID: " + currentCustomerID;

        document.getElementById("budgetSection").style.display = "block";

        customerForm.reset();

    } catch (error) {

        console.error("Registration Error:", error);

        document.getElementById("result").innerText =
            "Registration failed: " + error.message;
    }

});


// SHOPPING BUDGET
budgetForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const budget = Number(document.getElementById("budget").value);

    if (!currentCustomerDocID) {
        document.getElementById("budgetResult").innerText =
            "Please register first.";
        return;
    }

    if (!Number.isFinite(budget) || budget <= 0) {
        document.getElementById("budgetResult").innerText =
            "Enter a valid budget.";
        return;
    }

    try {

        await updateDoc(
            doc(db, "customers", currentCustomerDocID),
            {
                budget: budget,
                budgetUpdatedAt: serverTimestamp()
            }
        );

        document.getElementById("budgetResult").innerText =
            "Budget Saved Successfully! Your Budget: ₹" + budget;

        budgetForm.reset();

    } catch (error) {

        console.error("Budget Error:", error);

        document.getElementById("budgetResult").innerText =
            "Budget saving failed: " + error.message;
    }

});

