import * as admin from "firebase-admin";

// Initialize Firebase Admin only if credentials are provided
let firebaseInitialized = false;

export function initializeFirebase() {
  if (firebaseInitialized) {
    return;
  }

  try {
    // Check if Firebase credentials are available
    const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT;
    
    if (!serviceAccount) {
      console.warn("FIREBASE_SERVICE_ACCOUNT not found. Firebase features will not work.");
      return;
    }

    const credentials = JSON.parse(serviceAccount);

    admin.initializeApp({
      credential: admin.credential.cert(credentials),
    });

    firebaseInitialized = true;
    console.log("Firebase Admin initialized successfully");
  } catch (error) {
    console.error("Failed to initialize Firebase:", error);
  }
}

export function isFirebaseInitialized(): boolean {
  return firebaseInitialized;
}

export function getFirestore() {
  if (!firebaseInitialized) {
    throw new Error("Firebase not initialized. Please configure FIREBASE_SERVICE_ACCOUNT.");
  }
  return admin.firestore();
}

export async function saveMatrixToFirebase(userId: string, matrixData: any) {
  const db = getFirestore();
  const docRef = await db.collection("matrices").add({
    ...matrixData,
    userId,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    updatedAt: admin.firestore.FieldValue.serverTimestamp(),
  });
  return docRef.id;
}

export async function loadMatricesFromFirebase(userId: string) {
  const db = getFirestore();
  const snapshot = await db
    .collection("matrices")
    .where("userId", "==", userId)
    .orderBy("updatedAt", "desc")
    .get();

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}

export async function getMatrixFromFirebase(matrixId: string) {
  const db = getFirestore();
  const doc = await db.collection("matrices").doc(matrixId).get();
  
  if (!doc.exists) {
    return null;
  }

  return {
    id: doc.id,
    ...doc.data(),
  };
}

export async function updateMatrixInFirebase(matrixId: string, matrixData: any) {
  const db = getFirestore();
  await db.collection("matrices").doc(matrixId).update({
    ...matrixData,
    updatedAt: admin.firestore.FieldValue.serverTimestamp(),
  });
}

export async function deleteMatrixFromFirebase(matrixId: string) {
  const db = getFirestore();
  await db.collection("matrices").doc(matrixId).delete();
}
