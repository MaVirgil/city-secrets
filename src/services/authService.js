import { signInWithEmailAndPassword, signOut, createUserWithEmailAndPassword, onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase.js';

async function logIn(email, password) {
  return await signInWithEmailAndPassword(
    auth,
    email,
    password
  );
}

async function signUp(email, password) {
  return await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );
}

async function logOut() {
  return await signOut(auth);
}

function subscribeToChange(callback) {
  return onAuthStateChanged(
    auth,
    callback
  );
}

export default {
  logIn,
  logOut,
  signUp,
  subscribeToChange
}