import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  getDoc,
  updateDoc,
  deleteDoc,
  doc,
} from 'firebase/firestore';
import { db } from '../firebase/config';

/**
 * Create a new wish
 */
export const createWish = async (userId, alias, wishData) => {
  try {
    // Check if user already has an active wish
    const existingWish = await query(
      collection(db, 'wishes'),
      where('postedBy', '==', userId),
      where('status', '==', 'open')
    );
    const existingWishDocs = await getDocs(existingWish);
    
    if (!existingWishDocs.empty) {
      throw new Error('You already have an active wish. Complete or close it first.');
    }

    // Create new wish
    const docRef = await addDoc(collection(db, 'wishes'), {
      title: wishData.title,
      description: wishData.description,
      category: wishData.category,
      postedBy: userId,
      alias: alias, // Store alias for display
      status: 'open',
      createdAt: new Date(),
    });

    return {
      wishId: docRef.id,
      ...wishData,
      postedBy: userId,
      alias: alias,
      status: 'open',
    };
  } catch (error) {
    throw error;
  }
};

/**
 * Get all open wishes
 */
export const getOpenWishes = async () => {
  try {
    const q = query(collection(db, 'wishes'), where('status', '==', 'open'));
    const querySnapshot = await getDocs(q);
    
    const wishes = [];
    querySnapshot.forEach((doc) => {
      wishes.push({
        wishId: doc.id,
        ...doc.data(),
      });
    });

    return wishes;
  } catch (error) {
    console.error('Error fetching open wishes:', error);
    return [];
  }
};

/**
 * Get user's wishes
 */
export const getUserWishes = async (userId) => {
  try {
    const q = query(collection(db, 'wishes'), where('postedBy', '==', userId));
    const querySnapshot = await getDocs(q);
    
    const wishes = [];
    querySnapshot.forEach((doc) => {
      wishes.push({
        wishId: doc.id,
        ...doc.data(),
      });
    });

    return wishes;
  } catch (error) {
    console.error('Error fetching user wishes:', error);
    return [];
  }
};

/**
 * Get single wish by ID
 */
export const getWishById = async (wishId) => {
  try {
    const docSnap = await getDoc(doc(db, 'wishes', wishId));
    if (docSnap.exists()) {
      return {
        wishId: docSnap.id,
        ...docSnap.data(),
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching wish:', error);
    return null;
  }
};

/**
 * Update wish status
 */
export const updateWishStatus = async (wishId, status) => {
  try {
    await updateDoc(doc(db, 'wishes', wishId), {
      status: status,
    });
  } catch (error) {
    throw error;
  }
};

/**
 * Delete/close user's wish
 */
export const closeWish = async (wishId, userId) => {
  try {
    const wish = await getWishById(wishId);
    
    if (!wish) {
      throw new Error('Wish not found');
    }
    
    if (wish.postedBy !== userId) {
      throw new Error('Unauthorized: You can only close your own wishes');
    }

    await updateWishStatus(wishId, 'closed');
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a wish permanently
 * Only the creator can delete their own wish
 */
export const deleteWish = async (wishId, userId) => {
  try {
    const wish = await getWishById(wishId);
    
    if (!wish) {
      throw new Error('Wish not found');
    }
    
    if (wish.postedBy !== userId) {
      throw new Error('Unauthorized: You can only delete your own wishes');
    }

    await deleteDoc(doc(db, 'wishes', wishId));
  } catch (error) {
    throw error;
  }
};
