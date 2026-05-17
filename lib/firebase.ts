// Firebase is OPTIONAL for ContractIQ
// Core functionality works without Firebase using localStorage
// Enable Firebase for: user auth, cloud storage, cross-device sync

import { initializeApp, getApps, type FirebaseApp } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'
import { getFirestore, type Firestore } from 'firebase/firestore'

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

export const isFirebaseConfigured = (): boolean => {
    return !!(
        process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
        process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID
    )
}

let app: FirebaseApp | undefined
let auth: Auth | undefined
let db: Firestore | undefined

export function getFirebaseApp(): FirebaseApp | null {
    if (!isFirebaseConfigured()) return null
    if (!app) {
        app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]
    }
    return app
}

export function getFirebaseAuth(): Auth | null {
    const firebaseApp = getFirebaseApp()
    if (!firebaseApp) return null
    if (!auth) auth = getAuth(firebaseApp)
    return auth
}

export function getFirebaseDb(): Firestore | null {
    const firebaseApp = getFirebaseApp()
    if (!firebaseApp) return null
    if (!db) db = getFirestore(firebaseApp)
    return db
}