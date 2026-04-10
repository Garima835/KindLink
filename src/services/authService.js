import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  setPersistence,
  browserLocalPersistence,
} from 'firebase/auth';
import { auth, db } from '../firebase/config';
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import { generateAnonymousAlias } from '../utils/helpers';

// Enable persistent authentication
setPersistence(auth, browserLocalPersistence);

/**
 * Sign up a new user with email and password
 * Only allows emails ending with @college.edu
 * Creates user document with anonymous alias
 */
export const signUp = async (email, password) => {
  // Validate college email
  if (!email.endsWith('@college.edu')) {
    throw new Error('Only @college.edu email addresses are allowed');
  }

  try {
    // Create user in Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Generate anonymous alias
    const alias = generateAnonymousAlias();

    // Create user document in Firestore
    await setDoc(doc(db, 'users', user.uid), {
      uid: user.uid,
      email: email,
      alias: alias,
      karma: 0,
      giftsReceived: 0,
      role: 'user',
      createdAt: new Date(),
    });

    return {
      uid: user.uid,
      email: email,
      alias: alias,
    };
  } catch (error) {
    throw error;
  }
};

/**
 * Sign in user with email and password
 */
export const signIn = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error) {
    throw error;
  }
};

/**
 * Sign out current user
 */
export const logOut = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    throw error;
  }
};

/**
 * Get current user data from Firestore
 */
export const getCurrentUserData = async (uid) => {
  try {
    const userDoc = await getDoc(doc(db, 'users', uid));
    if (userDoc.exists()) {
      const data = userDoc.data();
      // Don't expose email in responses
      return {
        uid: data.uid,
        alias: data.alias,
        karma: data.karma,
        giftsReceived: data.giftsReceived || 0,
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching user:', error);
    return null;
  }
};

/**
 * Update user karma score
 */
export const updateUserKarma = async (userId, karmaChange) => {
  try {
    const userRef = doc(db, 'users', userId);
    const userDoc = await getDoc(userRef);
    
    if (!userDoc.exists()) {
      throw new Error('User not found');
    }

    const currentKarma = userDoc.data().karma || 0;
    const newKarma = Math.max(0, currentKarma + karmaChange); // Ensure karma doesn't go below 0

    await updateDoc(userRef, {
      karma: newKarma,
    });
  } catch (error) {
    console.error('Error updating user karma:', error);
    throw error;
  }
};

/**
 * Update user gifts received count
 */
export const updateUserGiftsReceived = async (userId, giftChange = 1) => {
  try {
    const userRef = doc(db, 'users', userId);
    const userDoc = await getDoc(userRef);
    
    if (!userDoc.exists()) {
      throw new Error('User not found');
    }

    const currentGiftsReceived = userDoc.data().giftsReceived || 0;
    const newGiftsReceived = Math.max(0, currentGiftsReceived + giftChange); // Ensure count doesn't go below 0

    await updateDoc(userRef, {
      giftsReceived: newGiftsReceived,
    });
  } catch (error) {
    console.error('Error updating user gifts received:', error);
    throw error;
  }
};
