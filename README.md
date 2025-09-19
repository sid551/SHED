# S.H.E.D NGO Website 🌍

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=flat&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)

**S.H.E.D** (Society for Human & Environmental Development) is a comprehensive NGO website built with modern web technologies, featuring Firebase integration for authentication, donations, volunteer management, and administrative oversight.

## ✨ Features

- 🔐 **Complete Authentication System** - Email/Password & Google Sign-in
- 💰 **Donation Platform** - Secure donation processing with real-time tracking
- 👥 **Volunteer Management** - Application system with admin oversight
- 📞 **Contact System** - Contact forms with Firebase integration
- 📊 **Admin Dashboard** - Comprehensive management interface
- 📱 **Responsive Design** - Mobile-first, works on all devices
- ♿ **Accessibility** - WCAG 2.1 AA compliant
- 🔔 **Smart Notifications** - User-friendly feedback system
- 🧪 **Built-in Testing** - Automated testing suite
- 📈 **Analytics & Monitoring** - Performance and error tracking

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- Firebase account
- Modern web browser

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/YOUR_USERNAME/shed-ngo-website.git
   cd shed-ngo-website
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure Firebase**

   - Follow the [Firebase Setup Guide](FIREBASE_SETUP.md)
   - Update `firebase-config.js` with your credentials

4. **Start development server**

   ```bash
   npm start
   ```

5. **Open in browser**
   ```
   http://localhost:8000
   ```

## 📁 Project Structure

```
shed-ngo-website/
├── 📄 index.html                 # Homepage
├── 🔧 setup.js                   # Application initialization
├── 🔐 auth.js                    # Authentication logic
├── 🔥 firebase-config.js         # Firebase configuration
├── 💰 donation.js                # Donation functionality
├── 📞 contact.js                 # Contact form logic
├── 👨‍💼 admin.js                   # Admin dashboard
├── 📱 app.js                     # Main application logic
├── 🖥️ server.js                  # Development server
│
├── 📁 pages/                     # All website pages
│   ├── 🔐 login.html
│   ├── 📝 register.html
│   ├── 💰 donation.HTML
│   ├── 📞 contact.html
│   ├── 👨‍💼 admin.html
│   └── ...
│
├── 🎨 styles/                    # CSS stylesheets
├── 🛠️ utils/                     # Utility modules
│   ├── 📊 logger.js
│   ├── 🔔 notifications.js
│   ├── ✅ validation.js
│   └── 🧪 testing.js
│
├── 🖼️ assets/                    # Images and media
└── 📚 Documentation/             # Setup and deployment guides
```

## 🔥 Firebase Collections

The application uses these Firestore collections:

- **`users`** - User profiles and authentication data
- **`donations`** - Donation records and donor information
- **`volunteers`** - Volunteer applications and status
- **`messages`** - Contact form submissions and newsletters

## 🛠️ Development

### Available Scripts

```bash
npm start          # Start development server
npm run simple     # Start simple HTTP server
npm test           # Run development server for testing
npm run serve      # Alternative server command
```

### Testing

- **Automated Tests**: Click the "🧪 Run Tests" button (development mode)
- **Manual Testing**: Follow the testing checklist in [DEPLOYMENT.md](DEPLOYMENT.md)
- **Console Testing**: Use browser console commands

### Built-in Development Tools

- **Error Logging** - Automatic error tracking
- **Performance Monitoring** - Real-time metrics
- **Form Validation** - Advanced validation framework
- **Notification System** - User feedback management

## 🚀 Deployment

### Firebase Hosting (Recommended)

1. **Install Firebase CLI**

   ```bash
   npm install -g firebase-tools
   ```

2. **Login and initialize**

   ```bash
   firebase login
   firebase init hosting
   ```

3. **Deploy**
   ```bash
   npm run firebase-deploy
   ```

### Other Platforms

- **Netlify** - Connect GitHub repository
- **Vercel** - Import from GitHub
- **GitHub Pages** - Enable in repository settings

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

## 📊 Admin Dashboard

Access the admin dashboard at `/pages/admin.html` with admin credentials.

**Features:**

- Real-time donation statistics
- Volunteer application management
- Contact message oversight
- Recent activity timeline
- Data export capabilities

**Admin Configuration:**
Update admin emails in `admin.js`:

```javascript
const ADMIN_EMAILS = ["admin@yourdomain.com"];
```

## 🔒 Security

- **Firebase Security Rules** - Production-ready data protection
- **Input Validation** - Client and server-side validation
- **Authentication** - Secure user sessions
- **Error Handling** - Graceful error management
- **HTTPS Enforcement** - Secure data transmission

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

- **Email**: shedngo@gmail.com
- **Phone**: +91-7977553712
- **Address**: Mumbai, Maharashtra, India

## 🙏 Acknowledgments

- Firebase for backend services
- Bootstrap for responsive design
- Font Awesome for icons
- Contributors and supporters

## 📈 Roadmap

- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] Email automation system
- [ ] Event management features
- [ ] Multi-language support
- [ ] Mobile app development
- [ ] Advanced analytics dashboard

---

**Made with ❤️ for social impact**

## 🔗 Links

- [Live Website](https://your-domain.com)
- [Firebase Setup Guide](FIREBASE_SETUP.md)
- [Deployment Guide](DEPLOYMENT.md)
- [Production Checklist](PRODUCTION_CHECKLIST.md)
- [Project Summary](PROJECT_SUMMARY.md)
