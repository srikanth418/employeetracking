// src/services/firestore.js
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
} from "firebase/firestore";
import { db } from "../../firebaseConfig";

// Add user
export const addUser = async (user) => {
  try {
    const docRef = await addDoc(collection(db, "users"), user);
    return docRef.id;
  } catch (e) {
    console.error("Error adding document: ", e);
  }
};

// Get all users
export const getUsers = async () => {
  const querySnapshot = await getDocs(collection(db, "users"));
  let users = [];
  querySnapshot.forEach((doc) => {
    users.push({ id: doc.id, ...doc.data() });
  });
  return users;
};

// Update user
export const updateUser = async (id, newData) => {
  const userRef = doc(db, "users", id);
  await updateDoc(userRef, newData);
};

// Delete user
export const deleteUser = async (id) => {
    console.log("delete");
  await deleteDoc(doc(db, "users", id));
};
