import { initializeApp } from 'firebase/app';

// Firebase's client-side config values are not secret — access to data is
// controlled by Firebase Security Rules, not by hiding these keys.
const firebaseConfig = {
  apiKey: 'AIzaSyAsljVre6iFAfKyzKiLEtRkMN1ukkwi3wc',
  authDomain: 'modulo-c1980.firebaseapp.com',
  projectId: 'modulo-c1980',
  storageBucket: 'modulo-c1980.firebasestorage.app',
  messagingSenderId: '936365011803',
  appId: '1:936365011803:web:b7397c0ec5efc25459207e',
  measurementId: 'G-S5SYLTSM78',
};

export const firebaseApp = initializeApp(firebaseConfig);
