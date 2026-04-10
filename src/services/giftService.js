import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  getDoc,
  updateDoc,
  doc,
  orderBy,
} from 'firebase/firestore';
import { db } from '../firebase/config';
import { generateGiftCode } from '../utils/helpers';
import { updateWishStatus, getWishById } from './wishService';
import { updateUserKarma, updateUserGiftsReceived } from './authService';

/**
 * Create a gift match
 * Prevents users from gifting their own wishes
 */
export const createGift = async (gifterId, wishId, dropPoint = 'Library Desk') => {
  try {
    // Get the wish details
    const wish = await getWishById(wishId);
    
    if (!wish) {
      throw new Error('Wish not found');
    }

    // Prevent user from gifting their own wish
    if (wish.postedBy === gifterId) {
      throw new Error('You cannot gift your own wish');
    }

    // Check if wish is still open
    if (wish.status !== 'open') {
      throw new Error('This wish is no longer available');
    }

    // Generate a secure 6-character gift code for gifter
    const giftCode = generateGiftCode();
    
    // Generate a pickup code for receiver
    const pickupCode = generateGiftCode();
    
    // Calculate expiration time (48 hours from now)
    const expiresAt = new Date(Date.now() + 48 * 60 * 60 * 1000);

    // Create gift document
    const docRef = await addDoc(collection(db, 'gifts'), {
      wishId: wishId,
      gifterId: gifterId,
      receiverId: wish.postedBy,
      code: giftCode,
      pickupCode: pickupCode,
      dropPoint: dropPoint,
      status: 'awaiting_drop', // awaiting_drop -> dropped -> collected -> completed
      createdAt: new Date(),
      expiresAt: expiresAt,
    });

    // Update wish status to matched
    await updateWishStatus(wishId, 'matched');

    // Create notification for receiver
    await createNotification(wish.postedBy, 'wish_accepted', {
      wishId: wishId,
      wishTitle: wish.title,
      pickupCode: pickupCode,
      dropPoint: dropPoint,
    });

    return {
      giftId: docRef.id,
      wishId: wishId,
      code: giftCode,
      pickupCode: pickupCode,
      dropPoint: dropPoint,
      status: 'awaiting_drop',
      expiresAt: expiresAt,
    };
  } catch (error) {
    throw error;
  }
};

/**
 * Get gifts for current user (both sent and received)
 */
export const getUserGifts = async (userId) => {
  try {
    // Query gifts where user is gifterId OR receiverId
    const sentQuery = query(
      collection(db, 'gifts'),
      where('gifterId', '==', userId)
    );
    
    const receivedQuery = query(
      collection(db, 'gifts'),
      where('receiverId', '==', userId)
    );

    const [sentSnapshot, receivedSnapshot] = await Promise.all([
      getDocs(sentQuery),
      getDocs(receivedQuery),
    ]);

    const gifts = [];

    sentSnapshot.forEach((doc) => {
      gifts.push({
        giftId: doc.id,
        ...doc.data(),
        type: 'sent',
      });
    });

    receivedSnapshot.forEach((doc) => {
      gifts.push({
        giftId: doc.id,
        ...doc.data(),
        type: 'received',
      });
    });

    return gifts;
  } catch (error) {
    console.error('Error fetching user gifts:', error);
    return [];
  }
};

/**
 * Get gift by ID (with authorization check)
 */
export const getGiftById = async (giftId, userId) => {
  try {
    const docSnap = await getDoc(doc(db, 'gifts', giftId));
    
    if (!docSnap.exists()) {
      throw new Error('Gift not found');
    }

    const gift = docSnap.data();

    // Only allow access if user is involved in the gift
    if (gift.gifterId !== userId && gift.receiverId !== userId) {
      throw new Error('Unauthorized: You cannot access this gift');
    }

    return {
      giftId: docSnap.id,
      ...gift,
    };
  } catch (error) {
    throw error;
  }
};

/**
 * Update gift status
 * Status flow: awaiting_drop → dropped → collected → completed
 */
export const updateGiftStatus = async (giftId, newStatus, userId) => {
  try {
    const gift = await getGiftById(giftId, userId);

    // Validate status flow
    const validStatuses = ['awaiting_drop', 'dropped', 'collected', 'completed'];
    if (!validStatuses.includes(newStatus)) {
      throw new Error('Invalid status');
    }

    await updateDoc(doc(db, 'gifts', giftId), {
      status: newStatus,
      updatedAt: new Date(),
    });

    // If dropped, increase giver's karma
    if (newStatus === 'dropped') {
      await updateUserKarma(gift.gifterId, 1); // Increase karma by 1
    }

    // If completed, update wish status to completed and increase receiver's gifts received count
    if (newStatus === 'completed') {
      await updateWishStatus(gift.wishId, 'completed');
      await updateUserGiftsReceived(gift.receiverId, 1); // Increase gifts received by 1
    }
  } catch (error) {
    throw error;
  }
};

/**
 * Create a notification for a user
 */
export const createNotification = async (userId, type, data) => {
  try {
    await addDoc(collection(db, 'notifications'), {
      userId: userId,
      type: type,
      data: data,
      read: false,
      createdAt: new Date(),
    });
  } catch (error) {
    console.error('Error creating notification:', error);
  }
};

/**
 * Get notifications for a user
 */
export const getUserNotifications = async (userId) => {
  try {
    const q = query(
      collection(db, 'notifications'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    
    const notifications = [];
    querySnapshot.forEach((doc) => {
      notifications.push({
        notificationId: doc.id,
        ...doc.data(),
      });
    });

    return notifications;
  } catch (error) {
    console.error('Error fetching notifications:', error);
    return [];
  }
};

/**
 * Mark notification as read
 */
export const markNotificationAsRead = async (notificationId) => {
  try {
    await updateDoc(doc(db, 'notifications', notificationId), {
      read: true,
    });
  } catch (error) {
    console.error('Error marking notification as read:', error);
  }
};

/**
 * Send a chat message between gifter and receiver
 */
export const sendChatMessage = async (giftId, senderId, message) => {
  try {
    const gift = await getDoc(doc(db, 'gifts', giftId));
    if (!gift.exists()) {
      throw new Error('Gift not found');
    }

    const giftData = gift.data();
    if (senderId !== giftData.gifterId && senderId !== giftData.receiverId) {
      throw new Error('Unauthorized to send message in this chat');
    }

    await addDoc(collection(db, 'chatMessages'), {
      giftId: giftId,
      senderId: senderId,
      message: message,
      createdAt: new Date(),
    });
  } catch (error) {
    throw error;
  }
};

/**
 * Get chat messages for a gift
 */
export const getChatMessages = async (giftId, userId) => {
  try {
    const gift = await getDoc(doc(db, 'gifts', giftId));
    if (!gift.exists()) {
      throw new Error('Gift not found');
    }

    const giftData = gift.data();
    if (userId !== giftData.gifterId && userId !== giftData.receiverId) {
      throw new Error('Unauthorized to view this chat');
    }

    const q = query(
      collection(db, 'chatMessages'),
      where('giftId', '==', giftId),
      orderBy('createdAt', 'asc')
    );
    const querySnapshot = await getDocs(q);
    
    const messages = [];
    querySnapshot.forEach((doc) => {
      messages.push({
        messageId: doc.id,
        ...doc.data(),
      });
    });

    return messages;
  } catch (error) {
    console.error('Error fetching chat messages:', error);
    return [];
  }
};
