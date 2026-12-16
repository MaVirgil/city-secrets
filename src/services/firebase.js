import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: 'AIzaSyCmRqBT_yYNOtqE9twNK8uwQIwQW61o-jE',
  authDomain: 'city-secrets-fb92c.firebaseapp.com',
  projectId: 'city-secrets-fb92c',
  storageBucket: 'city-secrets-fb92c.firebasestorage.app',
  messagingSenderId: '156851776548',
  appId: '1:156851776548:web:4a26cdadf9e869bbeb7cb1',
};

const app = initializeApp(firebaseConfig);

const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

const db = getFirestore(app);

const storage = getStorage(app);

export { auth, db, storage };
