const admin = require('firebase-admin');

const db = admin.firestore();

/**
 * Get reference to a collection
 */
const getCollection = (collectionName) => {
  return db.collection(collectionName);
};

/**
 * Get document by ID
 */
const getDocById = async (collectionName, docId) => {
  try {
    const doc = await db.collection(collectionName).doc(docId).get();
    return doc.exists ? { id: doc.id, ...doc.data() } : null;
  } catch (error) {
    console.error(`Error getting document from ${collectionName}:`, error);
    throw error;
  }
};

/**
 * Create a new document
 */
const createDoc = async (collectionName, data) => {
  try {
    const docRef = await db.collection(collectionName).add({
      ...data,
      createdAt: admin.firestore.Timestamp.now(),
      updatedAt: admin.firestore.Timestamp.now(),
    });
    return { id: docRef.id, ...data };
  } catch (error) {
    console.error(`Error creating document in ${collectionName}:`, error);
    throw error;
  }
};

/**
 * Update document
 */
const updateDoc = async (collectionName, docId, data) => {
  try {
    await db.collection(collectionName).doc(docId).update({
      ...data,
      updatedAt: admin.firestore.Timestamp.now(),
    });
    return { id: docId, ...data };
  } catch (error) {
    console.error(`Error updating document in ${collectionName}:`, error);
    throw error;
  }
};

/**
 * Delete document
 */
const deleteDoc = async (collectionName, docId) => {
  try {
    await db.collection(collectionName).doc(docId).delete();
    return { success: true, id: docId };
  } catch (error) {
    console.error(`Error deleting document from ${collectionName}:`, error);
    throw error;
  }
};

/**
 * Query collection
 */
const queryCollection = async (collectionName, conditions = []) => {
  try {
    let query = db.collection(collectionName);

    conditions.forEach((condition) => {
      const { field, operator, value } = condition;
      query = query.where(field, operator, value);
    });

    const snapshot = await query.get();
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error(`Error querying ${collectionName}:`, error);
    throw error;
  }
};

module.exports = {
  db,
  getCollection,
  getDocById,
  createDoc,
  updateDoc,
  deleteDoc,
  queryCollection,
};
