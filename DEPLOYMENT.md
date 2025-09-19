# Deployment Guide for S.H.E.D NGO Website

## Overview

This guide covers deploying the S.H.E.D NGO website to various hosting platforms with Firebase backend integration.

## Prerequisites

- Completed Firebase setup (see FIREBASE_SETUP.md)
- Firebase CLI installed: `npm install -g firebase-tools`
- Git repository set up

## Option 1: Firebase Hosting (Recommended)

### Step 1: Initialize Firebase Hosting

```bash
# Login to Firebase
firebase login

# Initialize Firebase in your project directory
firebase init hosting

# Select your Firebase project
# Set public directory to: . (current directory)
# Configure as single-page app: No
# Set up automatic builds: No
```

### Step 2: Configure firebase.json

Create or update `firebase.json`:

```json
{
  "hosting": {
    "public": ".",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**",
      "FIREBASE_SETUP.md",
      "DEPLOYMENT.md",
      "README_NEW.md"
    ],
    "rewrites": [
      {
        "source": "/admin",
        "destination": "/pages/admin.html"
      }
    ],
    "headers": [
      {
        "source": "**/*.@(js|css)",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "max-age=31536000"
          }
        ]
      }
    ]
  }
}
```

### Step 3: Deploy

```bash
# Deploy to Firebase Hosting
firebase deploy --only hosting

# Your site will be available at:
# https://your-project-id.web.app
```

## Option 2: Netlify

### Step 1: Prepare for Netlify

1. Push your code to GitHub/GitLab
2. Sign up at [Netlify](https://netlify.com)
3. Connect your repository

### Step 2: Build Settings

- **Build command**: Leave empty (static site)
- **Publish directory**: `.` (root directory)
- **Environment variables**: Add Firebase config if needed

### Step 3: Deploy

1. Click "Deploy site"
2. Your site will be available at a Netlify URL
3. Configure custom domain if needed

## Option 3: Vercel

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Deploy

```bash
# In your project directory
vercel

# Follow the prompts
# Select: No framework detected
# Build command: Leave empty
# Output directory: . (current directory)
```

## Option 4: GitHub Pages

### Step 1: Prepare Repository

1. Push code to GitHub
2. Go to repository Settings > Pages
3. Select source: Deploy from a branch
4. Choose: main branch / (root)

### Step 2: Configure

- GitHub Pages serves static files
- Your site will be at: `https://username.github.io/repository-name`

## Post-Deployment Configuration

### 1. Update Firebase Configuration

After deployment, update your Firebase project settings:

1. Go to Firebase Console > Authentication > Settings
2. Add your domain to "Authorized domains"
3. Example: `your-site.web.app`, `your-custom-domain.com`

### 2. Update Firestore Security Rules

For production, update your Firestore rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    // Anyone can read donations (for public display)
    match /donations/{donationId} {
      allow read: if true;
      allow write: if request.auth != null;
    }

    // Anyone can write to volunteers and messages
    match /volunteers/{volunteerId} {
      allow read: if request.auth != null;
      allow write: if true;
    }

    match /messages/{messageId} {
      allow read: if request.auth != null;
      allow write: if true;
    }
  }
}
```

### 3. Environment Variables (if needed)

For sensitive configuration, use environment variables:

**Netlify:**

- Go to Site settings > Environment variables
- Add Firebase config variables

**Vercel:**

- Go to Project settings > Environment Variables
- Add Firebase config variables

### 4. Custom Domain Setup

**Firebase Hosting:**

```bash
# Add custom domain
firebase hosting:channel:deploy live --expires 1h
```

**Netlify:**

- Go to Domain settings
- Add custom domain
- Configure DNS

## Testing Deployment

### 1. Functionality Checklist

- [ ] Homepage loads correctly
- [ ] User registration works
- [ ] User login works
- [ ] Google sign-in works
- [ ] Donation form submits
- [ ] Contact form submits
- [ ] Admin panel accessible (for admin users)
- [ ] All navigation links work
- [ ] Mobile responsiveness

### 2. Firebase Integration Test

- [ ] User data saves to Firestore
- [ ] Donations save to database
- [ ] Contact messages save
- [ ] Volunteer applications save
- [ ] Admin dashboard shows data

### 3. Performance Test

- [ ] Page load times < 3 seconds
- [ ] Images load properly
- [ ] Forms submit quickly
- [ ] No console errors

## Monitoring and Analytics

### 1. Firebase Analytics

Enable Google Analytics in Firebase Console for user tracking.

### 2. Performance Monitoring

Enable Performance Monitoring in Firebase Console.

### 3. Error Tracking

Consider adding error tracking:

```javascript
// Add to your main JavaScript files
window.addEventListener("error", (e) => {
  console.error("Global error:", e.error);
  // Send to your error tracking service
});
```

## Maintenance

### 1. Regular Updates

- Update Firebase SDK versions
- Update dependencies
- Monitor security advisories

### 2. Backup Strategy

- Regular Firestore exports
- Code repository backups
- Asset backups

### 3. Security Reviews

- Review Firestore security rules
- Monitor authentication logs
- Check for suspicious activity

## Troubleshooting

### Common Issues:

1. **CORS Errors**

   - Add your domain to Firebase authorized domains
   - Check Firestore security rules

2. **Module Import Errors**

   - Ensure proper HTTPS serving
   - Check Firebase SDK versions

3. **Authentication Issues**

   - Verify Firebase config
   - Check authorized domains

4. **Database Permission Errors**
   - Review Firestore security rules
   - Check user authentication state

### Getting Help:

- Firebase Documentation: https://firebase.google.com/docs
- Firebase Support: https://firebase.google.com/support
- Community Forums: https://stackoverflow.com/questions/tagged/firebase

## Success Metrics

Track these metrics post-deployment:

- User registrations
- Donation submissions
- Contact form submissions
- Volunteer applications
- Page views and engagement
- Error rates
- Performance metrics

Your S.H.E.D NGO website is now ready for production use! 🚀
