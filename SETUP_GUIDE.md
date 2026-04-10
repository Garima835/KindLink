# KindLink Setup & Deployment Guide

## Step 1: Firebase Project Setup

### Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Name it "KindLink" (or your preferred name)
4. Accept the default settings and create the project

### Enable Authentication

1. In Firebase Console, go to **Authentication**
2. Click **Sign-in method** tab
3. Enable **Email/Password**
4. Save

### Create Firestore Database

1. Go to **Firestore Database**
2. Click **Create database**
3. Start in **Test mode** (for development)
4. Choose a location (closest to your region)
5. Create the database

### Get Firebase Config

1. Go to **Project Settings** (gear icon)
2. Scroll to "Your apps"
3. Select the Web app (create if needed)
4. Copy the Firebase config object

```javascript
{
  apiKey: "...",
  authDomain: "...",
  projectId: "...",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
}
```

## Step 2: Local Development Setup

### Create Environment File

Create `.env.local` in the project root:

```env
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
```

### Install Dependencies

```bash
cd /Users/moonlight/Desktop/ReactJS/GiftMe
npm install
```

### Start Development Server

```bash
npm start
```

The app will open at `http://localhost:3000`

## Step 3: Configure Firestore Security Rules

### Important: Update Security Rules

⚠️ **Never leave database in Test mode in production!**

1. Go to Firebase Console → Firestore Database → Rules
2. Replace the default rules with the rules from `src/firebase/firestore-rules.txt`:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users Collection Rules
    match /users/{userId} {
      allow read: if request.auth.uid == userId;
      allow write: if request.auth.uid == userId;
    }

    // Wishes Collection Rules
    match /wishes/{wishId} {
      allow read: if request.auth != null && 
                     (resource.data.status == 'open' || 
                      request.auth.uid == resource.data.postedBy);
      allow create: if request.auth != null &&
                       request.resource.data.postedBy == request.auth.uid &&
                       request.resource.data.title is string &&
                       request.resource.data.description is string &&
                       request.resource.data.category is string &&
                       request.resource.data.status == 'open';
      allow update: if request.auth.uid == resource.data.postedBy;
      allow delete: if isAdmin();
    }

    // Gifts Collection Rules
    match /gifts/{giftId} {
      allow read: if request.auth.uid == resource.data.gifterId ||
                     request.auth.uid == resource.data.receiverId;
      allow create: if request.auth != null &&
                       request.resource.data.gifterId == request.auth.uid &&
                       request.resource.data.gifterId != request.resource.data.receiverId &&
                       request.resource.data.code is string &&
                       request.resource.data.status == 'awaiting_drop';
      allow update: if request.auth.uid == resource.data.gifterId ||
                       request.auth.uid == resource.data.receiverId;
    }

    function isAdmin() {
      return request.auth != null && 
             get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
  }
}
```

3. Publish the rules

## Step 4: Testing the Application

### Create Test Accounts

1. Open the app at http://localhost:3000
2. Click "Sign Up"
3. Use test emails like:
   - `test1@college.edu`
   - `test2@college.edu`
4. Password example: `TestPassword123`

### Test Workflows

1. **Signup & Login**: Create accounts and login
2. **Create Wish**: Create a wish with title and description
3. **Browse Wishes**: See wishes from other users
4. **Create Gift**: Gift another user's wish
5. **Track Gifts**: Monitor gift status

### Common Issues

**Issue**: "Only @college.edu email addresses are allowed"
- **Fix**: Use email ending with `@college.edu`

**Issue**: "Password must be at least 6 characters..."
- **Fix**: Use password with uppercase, lowercase, and numbers

**Issue**: CORS errors
- **Fix**: Check Firebase config is correct in `.env.local`

**Issue**: Can't read other users' wishes
- **Fix**: Check Firestore security rules are published correctly

## Step 5: Production Deployment

### Build the App

```bash
npm run build
```

This creates an optimized build in the `build/` folder.

### Deploy to Firebase Hosting

1. **Install Firebase CLI**
```bash
npm install -g firebase-tools
```

2. **Initialize Firebase**
```bash
firebase init hosting
```
When prompted:
- Select your Firebase project
- Use `build` as the public directory
- Choose `No` for single-page app (we'll configure it)

3. **Configure for Single-Page App**

Edit `firebase.json`:
```json
{
  "hosting": {
    "public": "build",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

4. **Deploy**
```bash
firebase deploy
```

Your app will be live at: `https://your-project-id.web.app`

## Step 6: Production Checklist

- [ ] Environment variables configured correctly
- [ ] Firestore security rules published (not in test mode)
- [ ] Authentication enabled for email/password
- [ ] Firebase Hosting configured
- [ ] App deployed and tested in production
- [ ] Custom domain set (optional)

## Step 7: Enable Custom Domain (Optional)

1. Go to Firebase Hosting
2. Click "Add custom domain"
3. Follow instructions to add DNS records
4. Firebase automatically provisions SSL certificate

## Monitoring & Maintenance

### View Logs

```bash
firebase functions:log
```

### Monitor Usage

Firebase Console shows:
- Authentication users
- Firestore reads/writes
- Hosting bandwidth

### Scaling Considerations

- Firestore scales automatically
- Consider setting billing alerts in Firebase
- Use Firebase Analytics for user insights

## Troubleshooting

### App Won't Start

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm start
```

### Firebase Connection Issues

1. Check `.env.local` file exists
2. Verify all Firebase config values
3. Ensure Firebase project exists
4. Check internet connection

### Firestore Security Rules Errors

1. Check rules are published (not pending)
2. Verify user is authenticated
3. Check request.auth.uid matches the document access rules

### Email Validation Not Working

1. Verify `@college.edu` is correct in helpers.js
2. Adjust email domain in `signUp` function in authService.js if needed

## Customization

### Change Email Domain

Edit `src/utils/helpers.js`:
```javascript
export const isValidCollegeEmail = (email) => {
  return email.endsWith('@yourdomain.edu');
};
```

### Change Anonymous Aliases

Edit `src/utils/helpers.js` in `generateAnonymousAlias()` function to customize adjectives and animals.

### Change Drop Point

Edit `src/services/giftService.js`, line with:
```javascript
dropPoint: 'Library Desk', // Change this
```

### Customize Colors

Edit `src/styles/index.css` CSS variables:
```css
:root {
  --primary-color: #8b5cf6;    /* Purple */
  --secondary-color: #06b6d4;  /* Cyan */
  /* ... */
}
```

## Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [React Router Documentation](https://reactrouter.com/)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security)
- [Firebase Hosting Guide](https://firebase.google.com/docs/hosting)

## Support

For issues:
1. Check browser console for errors
2. Verify Firebase config
3. Check Firestore rules
4. Review authentication settings

---

**KindLink is ready to deploy! 🚀**
