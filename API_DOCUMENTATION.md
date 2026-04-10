# KindLink API Documentation

## Authentication Service (`authService.js`)

### `signUp(email, password)`
Create a new user account with anonymous alias generation.

**Parameters:**
- `email` (string): User's @college.edu email
- `password` (string): Password (min 6 chars, uppercase, lowercase, number)

**Returns:**
```javascript
{
  uid: string,
  email: string,
  alias: string
}
```

**Throws:**
- "Only @college.edu email addresses are allowed"
- Firebase auth errors

**Example:**
```javascript
try {
  const user = await signUp('student@college.edu', 'SecurePass123');
  console.log('Welcome, ' + user.alias);
} catch (error) {
  console.error(error.message);
}
```

---

### `signIn(email, password)`
Authenticate user with email and password.

**Parameters:**
- `email` (string): User's email
- `password` (string): User's password

**Returns:**
```javascript
{
  uid: string,
  email: string,
  // ... other Firebase User properties
}
```

**Example:**
```javascript
const user = await signIn('student@college.edu', 'SecurePass123');
```

---

### `logOut()`
Sign out the current user.

**Returns:** Promise<void>

**Example:**
```javascript
await logOut();
```

---

### `getCurrentUserData(uid)`
Get current user's data from Firestore.

**Parameters:**
- `uid` (string): User's Firebase UID

**Returns:**
```javascript
{
  uid: string,
  email: string,
  alias: string,
  karma: number,
  role: string,
  createdAt: Timestamp
}
```

---

### `getUserById(uid)`
Get public user data (email hidden).

**Parameters:**
- `uid` (string): User's Firebase UID

**Returns:**
```javascript
{
  uid: string,
  alias: string,
  karma: number
}
```

**Note:** Email is intentionally excluded for privacy.

---

## Wish Service (`wishService.js`)

### `createWish(userId, alias, wishData)`
Create a new wish for the user.

**Parameters:**
- `userId` (string): User's UID
- `alias` (string): User's anonymous alias
- `wishData` (object):
  - `title` (string): Wish title (min 5 chars)
  - `description` (string): Wish details (min 10 chars)
  - `category` (string): One of book, coffee, snacks, stationery, help, other

**Returns:**
```javascript
{
  wishId: string,
  title: string,
  description: string,
  category: string,
  postedBy: string,
  alias: string,
  status: 'open',
  createdAt: Timestamp
}
```

**Throws:**
- "You already have an active wish. Complete or close it first."
- Validation errors

**Example:**
```javascript
const wish = await createWish(userId, alias, {
  title: 'Coffee for Late Night Study',
  description: 'Studying for finals and need caffeine boost...',
  category: 'coffee'
});
```

---

### `getOpenWishes()`
Get all open wishes from the community.

**Returns:**
```javascript
[
  {
    wishId: string,
    title: string,
    description: string,
    category: string,
    alias: string,
    status: 'open',
    createdAt: Timestamp
  },
  // ...
]
```

---

### `getUserWishes(userId)`
Get all wishes created by a specific user.

**Parameters:**
- `userId` (string): User's UID

**Returns:** Array of wish objects

---

### `getWishById(wishId)`
Get a single wish by ID.

**Parameters:**
- `wishId` (string): Wish document ID

**Returns:** Wish object or null

---

### `updateWishStatus(wishId, status)`
Update wish status.

**Parameters:**
- `wishId` (string): Wish document ID
- `status` (string): One of 'open', 'matched', 'completed', 'closed'

---

### `closeWish(wishId, userId)`
Close a wish (user's own wishes only).

**Parameters:**
- `wishId` (string): Wish document ID
- `userId` (string): User's UID

**Throws:**
- "Unauthorized: You can only close your own wishes"

---

## Gift Service (`giftService.js`)

### `createGift(gifterId, wishId)`
Create a gift match for a wish.

**Parameters:**
- `gifterId` (string): User's UID (who is gifting)
- `wishId` (string): The wish being matched

**Returns:**
```javascript
{
  giftId: string,
  wishId: string,
  code: string,
  status: 'awaiting_drop',
  expiresAt: Timestamp
}
```

**Throws:**
- "You cannot gift your own wish"
- "This wish is no longer available"
- Validation errors

**Example:**
```javascript
const gift = await createGift(currentUserId, selectedWishId);
console.log(`Gift code: ${gift.code}`); // e.g., A3K9M2
```

---

### `getUserGifts(userId)`
Get gifts where user is gifterId or receiverId.

**Parameters:**
- `userId` (string): User's UID

**Returns:**
```javascript
[
  {
    giftId: string,
    wishId: string,
    gifterId: string,
    receiverId: string,
    code: string,
    dropPoint: string,
    status: string,
    type: 'sent' | 'received',
    createdAt: Timestamp,
    expiresAt: Timestamp
  },
  // ...
]
```

---

### `getGiftById(giftId, userId)`
Get a single gift (authorization check).

**Parameters:**
- `giftId` (string): Gift document ID
- `userId` (string): User's UID

**Returns:** Gift object

**Throws:**
- "Gift not found"
- "Unauthorized: You cannot access this gift"

---

### `updateGiftStatus(giftId, newStatus, userId)`
Update gift status in the flow.

**Parameters:**
- `giftId` (string): Gift document ID
- `newStatus` (string): One of 'awaiting_drop', 'dropped', 'collected', 'completed'
- `userId` (string): User's UID

**Status Flow:**
```
awaiting_drop → dropped → collected → completed
```

**Example:**
```javascript
// Giver marks as dropped
await updateGiftStatus(giftId, 'dropped', userId);

// Later, receiver marks as collected
await updateGiftStatus(giftId, 'collected', userId);

// Finally, receiver marks as completed
await updateGiftStatus(giftId, 'completed', userId);
```

---

### `verifyGiftCode(giftCode)`
Verify a gift code and return gift details.

**Parameters:**
- `giftCode` (string): 6-character gift code

**Returns:** Gift object (without private fields)

**Throws:**
- "Invalid gift code"
- "Gift code has expired"

**Example:**
```javascript
try {
  const gift = await verifyGiftCode('A3K9M2');
  console.log(`Gift for wish ${gift.wishId}`);
} catch (error) {
  console.error('Invalid or expired code');
}
```

---

## Utility Functions (`helpers.js`)

### `generateAnonymousAlias()`
Generate a random anonymous alias.

**Returns:** string (e.g., "SilentFox42")

**Example:**
```javascript
const alias = generateAnonymousAlias();
// Output: "BraveEagle87"
```

---

### `generateGiftCode()`
Generate a secure 6-character gift code.

**Returns:** string (uppercase alphanumeric)

**Format:** Always 6 characters, uppercase letters and numbers
**Example:** "A3K9M2", "XY2ZQ8"

---

### `formatDate(date)`
Format Firestore timestamp to readable date.

**Parameters:**
- `date` (Timestamp | Date): Firestore timestamp or JS Date

**Returns:** string (MM/DD/YYYY)

**Example:**
```javascript
formatDate(wish.createdAt); // "12/15/2025"
```

---

### `formatDateTime(date)`
Format Firestore timestamp with time.

**Returns:** string (MM/DD/YYYY HH:mm)

**Example:**
```javascript
formatDateTime(gift.createdAt); // "12/15/2025 14:30"
```

---

### `isExpired(date)`
Check if a date has passed.

**Returns:** boolean

---

### `getTimeRemaining(expiryDate)`
Get human-readable time remaining.

**Returns:** string

**Examples:**
- "24h 30m remaining"
- "45m remaining"
- "Expired"

---

### `isValidCollegeEmail(email)`
Validate @college.edu email format.

**Returns:** boolean

---

### `isStrongPassword(password)`
Validate password strength (min 6 chars, uppercase, lowercase, number).

**Returns:** boolean

---

## Auth Context Hook (`useAuth`)

Access authentication state throughout the app.

**Returns:**
```javascript
{
  user: User | null,              // Firebase User object
  userData: UserData | null,      // User Firestore data
  loading: boolean,               // Loading state
  error: string | null,           // Error message
  isAuthenticated: boolean        // User logged in?
}
```

**Usage:**
```javascript
import { useAuth } from '../context/AuthContext';

function MyComponent() {
  const { user, userData, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) return <Redirect to="/login" />;
  
  return <h1>Welcome, {userData.alias}!</h1>;
}
```

---

## Data Models

### User Document
```javascript
{
  uid: string,              // Firebase UID (document ID)
  email: string,           // @college.edu email
  alias: string,           // Anonymous alias (e.g., SilentFox42)
  karma: number,           // Karma points (default 0)
  role: string,            // 'user' or 'admin'
  createdAt: Timestamp     // Account creation time
}
```

### Wish Document
```javascript
{
  wishId: string,          // Document ID
  title: string,           // Wish title
  description: string,     // Full description
  category: string,        // Category (book, coffee, snacks, etc.)
  postedBy: string,        // Creator's UID
  alias: string,           // Creator's alias (stored for display)
  status: string,          // 'open' | 'matched' | 'completed' | 'closed'
  createdAt: Timestamp     // Creation time
}
```

### Gift Document
```javascript
{
  giftId: string,          // Document ID
  wishId: string,          // Related wish ID
  gifterId: string,        // Sender's UID
  receiverId: string,      // Receiver's (wish creator's) UID
  code: string,            // Unique 6-char code (e.g., A3K9M2)
  dropPoint: string,       // Delivery location
  status: string,          // 'awaiting_drop' | 'dropped' | 'collected' | 'completed'
  createdAt: Timestamp     // Creation time
  expiresAt: Timestamp     // Code expiration (48h after creation)
}
```

---

## Error Handling

All service functions throw errors with descriptive messages.

**Common Errors:**
- "Only @college.edu email addresses are allowed"
- "You already have an active wish..."
- "You cannot gift your own wish"
- "Invalid gift code"
- "Gift code has expired"
- Firebase authentication errors

**Error Handling Pattern:**
```javascript
try {
  await someService();
} catch (error) {
  console.error(error.message);
  // Show user-friendly alert
}
```

---

## Security Notes

1. **Email Privacy**: User emails never included in public API responses
2. **Gift Codes**: Always uppercase, random, expire after 48 hours
3. **Firestore Rules**: Enforce authorization at database level
4. **No Real Names**: Only aliases visible in UI
5. **One Active Wish**: Users can only have one open wish at a time

---

## Testing Checklist

- [ ] Sign up with @college.edu email
- [ ] Verify random alias is generated
- [ ] Create wish with title and description
- [ ] Browse wishes from other users
- [ ] Create gift match
- [ ] Verify gift code is generated
- [ ] Update gift status through all states
- [ ] Track sent and received gifts
- [ ] Verify emails are never exposed
- [ ] Test 48-hour code expiration
- [ ] Test one-wish-per-user limitation

---

**API Last Updated:** December 2025
