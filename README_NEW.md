# S.H.E.D NGO Website 🌍

## About ✨

**S.H.E.D** (Society for Human & Environmental Development) is a comprehensive NGO website built with **HTML**, **CSS**, **JavaScript**, and **Firebase**. The website provides a complete platform for donations, volunteer management, contact forms, and administrative oversight.

## Features 🌟

- **🏠 Home Page**: Showcases the NGO's vision, mission, and impact statistics
- **🔐 Authentication System**: Complete user registration and login with Firebase Auth
- **💰 Donation Platform**: Secure donation processing with real-time tracking
- **👥 Volunteer Management**: Volunteer registration and application system
- **📞 Contact System**: Contact forms with Firebase database integration
- **📊 Admin Dashboard**: Complete administrative panel for managing all data
- **📱 Responsive Design**: Fully optimized for all devices
- **🔔 Newsletter Subscription**: Email subscription system
- **🌐 Google Authentication**: Sign in with Google integration

## Technology Stack 🛠️

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Firebase (Authentication, Firestore Database)
- **Styling**: Bootstrap 5, Font Awesome icons
- **Authentication**: Firebase Auth with Email/Password and Google Sign-in
- **Database**: Cloud Firestore for real-time data storage

## Prerequisites ✅

- A modern web browser
- Firebase account (for backend services)
- Code editor (VS Code recommended)
- Local web server (for development)

## Quick Start 🚀

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/shed-ngo-website.git
cd SHED-main
```

### 2. Set up Firebase

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication (Email/Password and Google)
3. Create a Firestore database
4. Copy your Firebase configuration
5. Update `firebase-config.js` with your config

### 3. Run the Project

```bash
# Using Python (recommended)
python -m http.server 8000

# Or using Node.js
npx http-server

# Then open http://localhost:8000
```

## Project Structure 🗂️

```
SHED-main/
│
├── index.html              # Homepage
├── app.js                  # Main JavaScript functionality
├── auth.js                 # Authentication logic
├── firebase-config.js      # Firebase configuration
├── donation.js             # Donation form functionality
├── contact.js              # Contact form functionality
├── admin.js                # Admin dashboard logic
├── FIREBASE_SETUP.md       # Detailed Firebase setup guide
│
├── pages/
│   ├── login.html          # User login page
│   ├── register.html       # User registration page
│   ├── donation.HTML       # Donation form page
│   ├── contact.html        # Contact page
│   ├── admin.html          # Admin dashboard
│   ├── causes.html         # Causes page
│   ├── events.html         # Events page
│   └── news.html           # News page
│
├── styles/
│   ├── styles.css          # Main stylesheet
│   ├── login.css           # Login page styles
│   ├── register.css        # Registration page styles
│   ├── donation.css        # Donation page styles
│   └── contact.css         # Contact page styles
│
└── assets/
    └── ...                 # Images and other assets
```

## Key Features Explained 📋

### Authentication System

- **User Registration**: Email/password and Google sign-in
- **Secure Login**: Firebase Authentication integration
- **Session Management**: Automatic login state detection
- **Admin Access**: Role-based access control for admin panel

### Donation System

- **Secure Forms**: Complete donation form with validation
- **Payment Integration**: Ready for payment processor integration
- **Real-time Tracking**: Donations stored in Firestore
- **Donor Management**: Complete donor information storage

### Admin Dashboard

- **Statistics Overview**: Real-time donation and volunteer stats
- **Data Management**: View and manage all donations, volunteers, and messages
- **Recent Activity**: Timeline of recent platform activity
- **Export Ready**: Data structure ready for reporting

### Contact & Volunteer System

- **Contact Forms**: Validated contact forms with Firebase storage
- **Newsletter Subscription**: Email collection for newsletters
- **Volunteer Applications**: Complete volunteer registration system
- **Message Management**: Admin can view and respond to all messages

## Firebase Collections 📊

The application uses these Firestore collections:

- **`users`**: User profiles and authentication data
- **`donations`**: All donation records and donor information
- **`volunteers`**: Volunteer applications and status
- **`messages`**: Contact form submissions and newsletter subscriptions

## Admin Access 👨‍💼

To access the admin dashboard:

1. Register/login with an admin email (configure in `admin.js`)
2. Navigate to `/pages/admin.html`
3. View comprehensive dashboard with all platform data

Default admin emails can be configured in `admin.js`:

```javascript
const ADMIN_EMAILS = ["admin@shed.org", "your-email@domain.com"];
```

## Development Setup 🔧

### Local Development

1. Set up Firebase (see `FIREBASE_SETUP.md`)
2. Update Firebase configuration
3. Start local server
4. Test all functionality

### Production Deployment

1. Configure Firebase Hosting
2. Update security rules
3. Set up proper authentication
4. Deploy using `firebase deploy`

## Security Considerations 🔒

- **Firestore Rules**: Update security rules for production
- **Environment Variables**: Store sensitive config securely
- **Payment Processing**: Integrate with secure payment providers
- **Email Verification**: Enable for production use
- **Admin Authentication**: Implement proper role-based access

## Contributing 🤝

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Support 📞

For support and questions:

- **Email**: shedngo@gmail.com
- **Phone**: +91-7977553712
- **Address**: Mumbai, Maharashtra, India

## License 📄

This project is licensed under the MIT License - see the [MIT License.md](MIT%20License.md) file for details.

## Acknowledgments 🙏

- Firebase for backend services
- Bootstrap for responsive design
- Font Awesome for icons
- Contributors and supporters of S.H.E.D

---

**Made with ❤️ for social impact**
