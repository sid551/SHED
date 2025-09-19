# Firebase Setup Guide for S.H.E.D NGO Website

## Prerequisites

1. A Google account
2. Access to the Firebase Console

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or "Add project"
3. Enter project name: `shed-ngo-website` (or your preferred name)
4. Enable Google Analytics (optional but recommended)
5. Click "Create project"

## Step 2: Enable Authentication

1. In your Firebase project, go to "Authentication" in the left sidebar
2. Click "Get started"
3. Go to the "Sign-in method" tab
4. Enable the following sign-in providers:
   - **Email/Password**: Click on it and toggle "Enable"
   - **Google**: Click on it, toggle "Enable", and add your project's domain

## Step 3: Create Firestore Database

1. Go to "Firestore Database" in the left sidebar
2. Click "Create database"
3. Choose "Start in test mode" (for development)
4. Select a location closest to your users
5. Click "Done"

## Step 4: Set up Firestore Security Rules

Replace the default rules with these (for development):

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read/write access to all users for development
    // In production, implement proper security rules
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

## Step 5: Get Firebase Configuration

1. Go to Project Settings (gear icon in the left sidebar)
2. Scroll down to "Your apps" section
3. Click "Web" icon (</>) to add a web app
4. Register your app with a nickname (e.g., "SHED Website")
5. Copy the Firebase configuration object

## Step 6: Update Firebase Configuration

1. Open `firebase-config.js` in your project
2. Replace the placeholder configuration with your actual Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-actual-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-actual-sender-id",
  appId: "your-actual-app-id",
};
```

## Step 7: Set up Hosting (Optional)

1. Install Firebase CLI: `npm install -g firebase-tools`
2. Login to Firebase: `firebase login`
3. Initialize Firebase in your project: `firebase init`
4. Select "Hosting" and configure:
   - Public directory: `.` (current directory)
   - Single-page app: `No`
   - Set up automatic builds: `No`
5. Deploy: `firebase deploy`

## Database Collections

The application will automatically create these collections:

### users

- Stores user profile information
- Document ID: User UID
- Fields: email, displayName, photoURL, createdAt

### donations

- Stores donation records
- Fields: amount, donorName, email, phone, address, country, comment, paymentMethod, status, timestamp, userId

### volunteers

- Stores volunteer applications
- Fields: name, email, phone, interest, status, timestamp, userId

### messages

- Stores contact form submissions and newsletter subscriptions
- Fields: name, email, subject, message, type, timestamp, userId

## Security Considerations for Production

1. **Update Firestore Rules**: Implement proper security rules based on user authentication
2. **Environment Variables**: Store Firebase config in environment variables
3. **Payment Processing**: Integrate with a real payment processor (Stripe, PayPal, etc.)
4. **Email Verification**: Enable email verification for new users
5. **Admin Panel**: Create an admin interface to manage donations, volunteers, and messages

## Testing the Setup

1. Open your website in a browser
2. Try registering a new account
3. Test the login functionality
4. Submit a donation form
5. Send a contact message
6. Check the Firebase Console to see if data is being stored

## Troubleshooting

### Common Issues:

1. **CORS Errors**: Make sure your domain is added to Firebase Authentication settings
2. **Permission Denied**: Check Firestore security rules
3. **Module Import Errors**: Ensure you're serving the files from a web server, not opening directly in browser
4. **Firebase Config**: Double-check that all configuration values are correct

### Development Server:

For local development, you can use Python's built-in server:

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Then access your site at `http://localhost:8000`

## Next Steps

1. Customize the UI/UX to match your organization's branding
2. Add more features like event management, blog posts, etc.
3. Implement proper error handling and user feedback
4. Add analytics and monitoring
5. Set up automated backups for your Firestore data
