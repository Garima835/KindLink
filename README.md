# KindLink - Anonymous Campus Gifting Platform

A secure, privacy-first platform for college communities to share wishes and exchange gifts anonymously.

## 🎁 Features

- **Anonymous Identity**: Random alias generation (e.g., SilentFox42)
- **Secure Authentication**: Firebase Auth with @college.edu email restriction
- **Wish System**: Create and browse wishes from community
- **Gift Matching**: Match wishes and exchange gifts with unique codes
- **Privacy First**: Real emails never exposed, only aliases visible
- **Status Tracking**: Track gift exchanges from creation to completion
- **Karma System**: Build goodwill in your community

## 📋 Project Structure

```
kindlink/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js          # Navigation header
│   │   ├── Footer.js          # Page footer
│   │   ├── PrivateRoute.js    # Protected route wrapper
│   │   ├── WishCard.js        # Wish display component
│   │   ├── GiftCard.js        # Gift display component
│   │   └── Alert.js           # Alert notifications
│   ├── pages/
│   │   ├── HomePage.js        # Landing page
│   │   ├── LoginPage.js       # Login page
│   │   ├── SignupPage.js      # Signup page
│   │   ├── DashboardPage.js   # User dashboard
│   │   ├── CreateWishPage.js  # Create wish form
│   │   ├── BrowseWishesPage.js # Browse wishes
│   │   └── MyGiftsPage.js     # Gift tracking
│   ├── services/
│   │   ├── authService.js     # Authentication logic
│   │   ├── wishService.js     # Wish operations
│   │   └── giftService.js     # Gift operations
│   ├── firebase/
│   │   ├── config.js          # Firebase configuration
│   │   └── firestore-rules.txt # Security rules
│   ├── context/
│   │   └── AuthContext.js     # Auth state management
│   ├── styles/
│   │   ├── index.css          # Global styles
│   │   ├── Header.css
│   │   ├── Footer.css
│   │   ├── AuthPages.css
│   │   ├── HomePage.css
│   │   ├── DashboardPage.css
│   │   ├── CreateWishPage.css
│   │   ├── BrowseWishesPage.css
│   │   ├── WishCard.css
│   │   ├── GiftCard.css
│   │   ├── MyGiftsPage.css
│   │   ├── Alert.css
│   │   └── Loading.css
│   ├── utils/
│   │   └── helpers.js         # Utility functions
│   ├── App.js                 # Main app component
│   └── index.js               # Entry point
├── .env.example               # Environment variables template
├── .gitignore
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Firebase project

### Installation

1. **Clone and Install**
```bash
cd /Users/moonlight/Desktop/ReactJS/GiftMe
npm install
```

2. **Set up Firebase**
   - Create a new Firebase project at [firebase.google.com](https://firebase.google.com)
   - Enable Authentication (Email/Password)
   - Enable Firestore Database
   - Get your Firebase config

3. **Configure Environment Variables**
   - Copy `.env.example` to `.env.local`
   - Add your Firebase configuration:
```env
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
```

4. **Add Firestore Security Rules**
   - Go to Firebase Console → Firestore Database → Rules
   - Copy the rules from `src/firebase/firestore-rules.txt`
   - Paste and publish the rules

5. **Start Development Server**
```bash
npm start
```
The app will open at `http://localhost:3000`

## 📚 Database Schema

### Users Collection
```javascript
{
  uid: string,              // Firebase UID
  email: string,           // User's @college.edu email
  alias: string,           // Anonymous alias (e.g., SilentFox42)
  karma: number,           // User karma score
  role: string,            // 'user' or 'admin'
  createdAt: timestamp     // Account creation time
}
```

### Wishes Collection
```javascript
{
  wishId: string,          // Document ID
  title: string,           // Wish title
  description: string,     // Wish details
  category: string,        // book, coffee, snacks, etc.
  postedBy: string,        // UID of wish creator
  alias: string,           // Creator's alias
  status: string,          // open, matched, completed, closed
  createdAt: timestamp     // Creation time
}
```

### Gifts Collection
```javascript
{
  giftId: string,          // Document ID
  wishId: string,          // Related wish ID
  gifterId: string,        // UID of gift sender
  receiverId: string,      // UID of wish creator
  code: string,            // 6-char uppercase code (e.g., A3K9M2)
  dropPoint: string,       // Where gift is left
  status: string,          // awaiting_drop, dropped, collected, completed
  createdAt: timestamp     // Creation time
  expiresAt: timestamp     // Code expiration (48 hours)
}
```

## 🔐 Security Features

- **Email Validation**: Only @college.edu emails allowed
- **Anonymous Aliases**: Real identities never exposed
- **Secure Gift Codes**: 6-character uppercase alphanumeric codes
- **48-Hour Expiration**: Gift codes expire automatically
- **Firestore Rules**: Row-level security on all collections
- **No Email Exposure**: User emails hidden from other users

## 🎯 Key Pages

### Home Page (`/`)
Landing page with information about KindLink. Accessible to all users.

### Login Page (`/login`)
Email and password authentication. Redirects to dashboard on success.

### Signup Page (`/signup`)
Registration with @college.edu email requirement. Auto-generates anonymous alias.

### Dashboard (`/dashboard`)
User's main landing page showing:
- Welcome message with alias
- Karma score
- Active wishes count
- Quick actions to create/browse wishes

### Create Wish (`/create-wish`)
Form to create a new wish with:
- Title and description
- Category selection
- Validation (one active wish per user)
- Privacy notice

### Browse Wishes (`/browse`)
Search and filter open wishes:
- Search by title/description
- Filter by category
- View only alias and wish details
- Gift matching interface

### My Gifts (`/my-gifts`)
Track sent and received gifts:
- Sent gifts: show code and status
- Received gifts: pickup instructions
- Status updates and tracking

## 💡 How It Works

1. **Sign Up**: Register with college email, get random anonymous alias
2. **Create Wish**: Post what you need (only one active at a time)
3. **Browse**: See what others are wishing for
4. **Gift**: Match a wish and create a gift exchange
5. **Exchange**: Use the unique code to drop/collect gifts at designated location
6. **Complete**: Mark gift as completed to finish the exchange

## 🛠️ Gift Status Flow

```
awaiting_drop → dropped → collected → completed
```

- **awaiting_drop**: Gift created, waiting to be delivered
- **dropped**: Gift left at drop location
- **collected**: Receiver picked up the gift
- **completed**: Gift exchange finished successfully

## 🔧 Available Scripts

```bash
# Start development server
npm start

# Build for production
npm build

# Run tests
npm test

# Eject (one-way operation - don't use unless necessary)
npm eject
```

## 📝 Important Notes

- **One Active Wish**: Users can only have one open wish at a time
- **No Email Exposure**: Email addresses are never shown in the UI
- **Secure Codes**: All gift codes are uppercase alphanumeric, 6 characters
- **48-Hour Window**: Gift codes expire 48 hours after creation
- **Anonymous Only**: The platform is designed for total anonymity

## 🚀 Deployment

To deploy to Firebase Hosting:

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Build the app
npm run build

# Deploy
firebase deploy
```

## 📞 Support

For issues or questions:
1. Check the console for error messages
2. Verify Firebase configuration
3. Check Firestore security rules
4. Ensure @college.edu email for signup

## 📄 License

This project is open source and available under the MIT License.

---

**Made with ❤️ for secure anonymous campus gifting**
