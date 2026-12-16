import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, storage } from './firebase.js';
import { randomizeLocation } from '../utils/geo.js';

async function createCuriosity({
  photoUri,
  title,
  takenAt,
  location,
  authorId,
}) {
  const blob = await readFileAsBlob(photoUri);

  const imageRef = ref(storage, `curiosities/${authorId}/${Date.now()}.jpg`);
  await uploadBytes(imageRef, blob, { contentType: 'image/jpeg' });

  const imageUrl = await getDownloadURL(imageRef);

  const { lat, lng } = randomizeLocation(location.lat, location.lng);

  await addDoc(collection(db, 'curiosities'), {
    title: title.trim(),
    imageUrl,
    lat,
    lng,
    takenAt,
    authorId,
    createdAt: serverTimestamp(),
  });
}

export default {
  createCuriosity,
};

function readFileAsBlob(uri) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.onload = () => resolve(xhr.response);
    xhr.onerror = () => reject(new Error('Could not read photo file'));
    xhr.responseType = 'blob';
    xhr.open('GET', uri, true);
    xhr.send(null);
  });
}