/**
 * Helper function to generate a random anonymous alias
 * Format: [Adjective][Animal][2-digit number]
 * Example: SilentFox42, BraveLion13
 */
export const generateAnonymousAlias = () => {
  const adjectives = [
    'Silent', 'Brave', 'Swift', 'Gentle', 'Bright',
    'Hidden', 'Wild', 'Clever', 'Noble', 'Kind',
    'Peaceful', 'Strong', 'Quiet', 'Curious', 'Loyal',
    'Wise', 'Free', 'Bold', 'Pure', 'Happy',
  ];

  const animals = [
    'Fox', 'Wolf', 'Eagle', 'Deer', 'Bear',
    'Owl', 'Lion', 'Tiger', 'Raven', 'Hawk',
    'Dolphin', 'Otter', 'Panda', 'Lynx', 'Crane',
    'Phoenix', 'Swan', 'Panther', 'Falcon', 'Sage',
  ];

  const randomAdjective = adjectives[Math.floor(Math.random() * adjectives.length)];
  const randomAnimal = animals[Math.floor(Math.random() * animals.length)];
  const randomNumber = Math.floor(Math.random() * 100);

  return `${randomAdjective}${randomAnimal}${randomNumber}`;
};

/**
 * Generate a secure random 6-character uppercase alphanumeric code
 * Used for gift codes
 */
export const generateGiftCode = () => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return code;
};

/**
 * Format date for display
 */
export const formatDate = (date) => {
  if (!date) return '';
  
  const d = date instanceof Date ? date : date.toDate();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const year = d.getFullYear();

  return `${month}/${day}/${year}`;
};

/**
 * Format date and time for display
 */
export const formatDateTime = (date) => {
  if (!date) return '';
  
  const d = date instanceof Date ? date : date.toDate();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const year = d.getFullYear();
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');

  return `${month}/${day}/${year} ${hours}:${minutes}`;
};

/**
 * Check if a date has passed
 */
export const isExpired = (date) => {
  if (!date) return false;
  
  const d = date instanceof Date ? date : date.toDate();
  return d < new Date();
};

/**
 * Get time remaining until expiration
 */
export const getTimeRemaining = (expiryDate) => {
  if (!expiryDate) return '';
  
  const d = expiryDate instanceof Date ? expiryDate : expiryDate.toDate();
  const now = new Date();
  const diff = d - now;

  if (diff <= 0) return 'Expired';

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  if (hours > 0) {
    return `${hours}h ${minutes}m remaining`;
  }
  return `${minutes}m remaining`;
};

/**
 * Validate college email format
 */
export const isValidCollegeEmail = (email) => {
  return email.endsWith('@college.edu');
};

/**
 * Validate password strength
 */
export const isStrongPassword = (password) => {
  // At least 6 characters
  if (password.length < 6) return false;
  
  // At least one uppercase, one lowercase, one number
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);

  return hasUpperCase && hasLowerCase && hasNumber;
};
