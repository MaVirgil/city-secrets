import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { 
  LOCATION_RANDOMIZATION_METERS, 
  MAX_DISTANCE_TO_SHOW_METERS, 
  MAX_NEARBY_TO_SHOW 
} from '../constants.js';
import {
  collection,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  limit,
  getDocs,
} from 'firebase/firestore';
import { db, storage } from './firebase.js';
import { randomizeLocation, distanceInMeters } from '../utils/geo.js';

const FETCH_LIMIT = 100;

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

  const { lat, lng } = randomizeLocation(
    location.lat, 
    location.lng, 
    LOCATION_RANDOMIZATION_METERS
  );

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

async function getNearbyCuriosities(location) {
  const q = query(
    collection(db, 'curiosities'),
    orderBy('createdAt', 'desc'),
    limit(FETCH_LIMIT),
  );

  const result = await getDocs(q);

  const curiosities = result.docs.map((doc) => {
    const data = doc.data();

    return {
      id: doc.id,
      ...data,
      createdAt: data.createdAt.toMillis(),
      distance: distanceInMeters(location, { lat: data.lat, lng: data.lng }),
    }
  });

  const nearby = curiosities
    .filter((c) => c.distance <= MAX_DISTANCE_TO_SHOW_METERS)
    .sort((a, b) => a.distance - b.distance)
    .slice(0, MAX_NEARBY_TO_SHOW);

  return nearby;
}

export default {
  createCuriosity,
  getNearbyCuriosities,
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
