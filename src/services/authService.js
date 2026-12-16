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

function formatErrorMessage(error) {
  switch (error?.code) {
    case 'auth/invalid-credential':
      return 'Wrong email or password.';
    case 'auth/invalid-email':
      return 'That email address is not valid.';
    case 'auth/missing-password':
      return 'Please enter a password.';
    case 'auth/email-already-in-use':
      return 'An account with that email already exists.';
    case 'auth/weak-password':
      return 'Password must be at least 6 characters.';
    case 'auth/network-request-failed':
      return 'No internet connection. Check your network and try again.';
    default:
      return 'Something went wrong. Please try again later.';
  }
}

export default {
  logIn,
  logOut,
  signUp,
  subscribeToChange,
  formatErrorMessage
}