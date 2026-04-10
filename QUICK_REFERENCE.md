# KindLink Quick Reference

## 🚀 Quick Start (5 minutes)

```bash
# 1. Install dependencies
cd /Users/moonlight/Desktop/ReactJS/GiftMe
npm install

# 2. Create .env.local with Firebase config
cp .env.example .env.local
# Edit .env.local with your Firebase credentials

# 3. Copy Firestore rules to Firebase Console
# Go to Firebase → Firestore → Rules
# Paste content from src/firebase/firestore-rules.txt

# 4. Start development
npm start
# Opens http://localhost:3000
```

---

## 📁 Project Structure at a Glance

```
src/
├── components/        # Reusable UI components
├── pages/            # Full page components (routes)
├── services/         # Firebase & business logic
├── firebase/         # Firebase config & rules
├── context/          # Auth state management
├── styles/           # CSS files
├── utils/            # Helper functions
└── App.js            # Main routing
```

---

## 🔐 Key Security Points

| What | Where | Why |
|------|-------|-----|
| Email never shown | Services filter responses | Privacy first |
| Gift codes expire | 48 hours auto-expiration | Safety/security |
| One wish per user | Frontend + Firestore check | Prevent spam |
| @college.edu only | Email validation on signup | Campus restricted |
| Firestore rules | Database-level enforcement | Can't bypass frontend |

---

## 📊 User Flow

```
┌─ Home Page
├─ Sign Up → @college.edu email → Random alias → Dashboard
├─ Login → Email/Password → Dashboard
└─ Dashboard
   ├─ Create Wish → Browse → Other Users See It
   ├─ Browse Wishes → Gift → Receive Code
   └─ My Gifts → Track Status
```

---

## 🎯 API Quick Ref

### Auth Service
```javascript
import { signUp, signIn, logOut } from './services/authService';

await signUp('user@college.edu', 'Pass123');
await signIn('user@college.edu', 'Pass123');
await logOut();
```

### Wish Service
```javascript
import { createWish, getOpenWishes } from './services/wishService';

const wish = await createWish(userId, alias, {
  title: '...',
  description: '...',
  category: 'book'
});

const allWishes = await getOpenWishes();
```

### Gift Service
```javascript
import { createGift, getUserGifts } from './services/giftService';

const gift = await createGift(gifterId, wishId);
// Returns: { giftId, code: 'A3K9M2', status, expiresAt }

const gifts = await getUserGifts(userId);
// Returns: [{ giftId, code, status, type: 'sent'|'received' }]
```

### Auth Hook
```javascript
import { useAuth } from './context/AuthContext';

const { user, userData, isAuthenticated } = useAuth();
// userData.alias, userData.karma
```

---

## 🛣️ Routes

| Path | Protected | Purpose |
|------|-----------|---------|
| `/` | No | Homepage/landing |
| `/login` | No | Login page |
| `/signup` | No | Signup page |
| `/dashboard` | **Yes** | User dashboard |
| `/create-wish` | **Yes** | Create wish form |
| `/browse` | **Yes** | Browse wishes |
| `/my-gifts` | **Yes** | Track gifts |

---

## 📱 Component Hierarchy

```
App
├── Header
├── Routes
│  ├── HomePage
│  ├── LoginPage
│  ├── SignupPage
│  ├── DashboardPage
│  ├── CreateWishPage
│  │  └── Alert
│  ├── BrowseWishesPage
│  │  ├── WishCard
│  │  │  └── WishCard (repeated)
│  │  └── Alert
│  └── MyGiftsPage
│     ├── GiftCard
│     │  └── GiftCard (repeated)
│     └── Alert
└── Footer
```

---

## 🎨 CSS Classes Quick Guide

### Buttons
```css
.btn-primary       /* Purple button */
.btn-secondary     /* White with border */
.btn-small         /* Small cyan button */
```

### Status Badges
```css
.status.open       /* Blue - open wish */
.status.matched    /* Yellow - matched wish */
.status.completed  /* Green - completed */
.status.closed     /* Gray - closed */
```

### Status Classes for Gifts
```css
.status-pending    /* awaiting_drop */
.status-dropped    /* dropped */
.status-collected  /* collected */
.status-completed  /* completed */
```

---

## 🔄 Gift Status Lifecycle

```
AWAITING_DROP
    ↓
    Sender shows code: "A3K9M2"
    Sender: Click "Mark as Dropped"
    ↓
DROPPED
    ↓
    Receiver picks up from "Library Desk"
    Receiver: Click "I've Collected the Gift"
    ↓
COLLECTED
    ↓
    Receiver: Click "Mark as Complete"
    ↓
COMPLETED ✓
```

---

## 📋 Database Collections

### users
- Read: Only own document
- Write: Only own document

### wishes
- Read: Own + all open wishes
- Create: If no active wish
- Update: Only own wishes

### gifts
- Read: Only if involved (gifterId or receiverId)
- Create: Authenticated users
- Update: Only if involved

---

## 🧪 Test Credentials Format

```
Email: test@college.edu
Password: TestPass123  (must have Upper, lower, number)

Generated Alias Examples:
- SilentFox42
- BraveLion87
- SwiftEagle23
```

---

## 🛠️ Common Customizations

### Change Email Domain
**File:** `src/utils/helpers.js`
```javascript
// Line ~95
return email.endsWith('@youruniversity.edu');
```

### Change Drop Point
**File:** `src/services/giftService.js`
```javascript
// Line ~35
dropPoint: 'Student Center Front Desk',
```

### Change Color Scheme
**File:** `src/styles/index.css`
```css
:root {
  --primary-color: #your-color;
  --secondary-color: #your-color;
}
```

### Change Alias Generation
**File:** `src/utils/helpers.js`
```javascript
// Modify adjectives[] and animals[] arrays
const adjectives = ['Your', 'Custom', 'Adjectives'];
const animals = ['Your', 'Custom', 'Animals'];
```

---

## 🚀 Deployment Checklist

```bash
# Build
npm run build

# Install Firebase tools
npm install -g firebase-tools

# Login
firebase login

# Initialize
firebase init hosting

# Deploy
firebase deploy
```

**Live at:** `https://your-project-id.web.app`

---

## 🐛 Debugging Tips

### Enable Firestore Logging
```javascript
// In App.js
import { enableLogging } from 'firebase/firestore';
enableLogging(true);
```

### Check Auth State
```javascript
// In browser console
firebase.auth().onAuthStateChanged(user => {
  console.log('Current user:', user);
});
```

### View Firestore Data
Go to Firebase Console → Firestore Database → Collections

### Network Requests
DevTools → Network tab (shows Firebase calls)

---

## 📞 Error Messages

| Error | Fix |
|-------|-----|
| "Only @college.edu..." | Use correct email domain |
| "Password must be..." | Use uppercase, lowercase, number |
| "You already have..." | Close/complete first wish |
| "You cannot gift..." | Can't gift your own wish |
| "Invalid gift code" | Check code spelling |
| "Code has expired" | Code expires after 48h |
| CORS error | Check Firebase config |

---

## 📚 File Sizes Reference

```
Components:     ~2KB each
Pages:          ~4KB each
Services:       ~3KB each
Styles:         ~2-3KB each
Total Bundle:   ~50KB (before compression)
```

---

## 🎓 Learning Resources

1. **Firebase Docs**: https://firebase.google.com/docs
2. **React Router**: https://reactrouter.com/
3. **Firestore Rules**: https://firebase.google.com/docs/firestore/security
4. **React Hooks**: https://react.dev/reference/react

---

## 💾 Useful Git Commands

```bash
# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial KindLink setup"

# Add remote
git remote add origin https://github.com/user/kindlink.git

# Push
git push -u origin main
```

---

## 🔗 Important Links

- Firebase Console: https://console.firebase.google.com
- React Dev Tools: https://react-devtools-tutorial.vercel.app/
- VS Code Extensions: Prettier, ES7+ React/Redux, Firebase

---

**Remember:** Always test locally before deploying to production! 🎁
