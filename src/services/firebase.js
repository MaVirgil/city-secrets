import { initializeApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: 'AIzaSyCmRqBT_yYNOtqE9twNK8uwQIwQW61o-jE',
  authDomain: 'city-secrets-fb92c.firebaseapp.com',
  projectId: 'city-secrets-fb92c',
  storageBucket: 'city-secrets-fb92c.firebasestorage.app',
  messagingSenderId: '156851776548',
  appId: '1:156851776548:web:4a26cdadf9e869bbeb7cb1',
};

const app = initializeApp(firebaseConfig);

export { app }
