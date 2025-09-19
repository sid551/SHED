# GitHub Setup Guide for S.H.E.D NGO Website

## � **SECURITY WARNING - READ FIRST!**

**⚠️ CRITICAL: Your `firebase-config.js` contains REAL API KEYS!**

Before pushing to GitHub, you MUST secure your configuration:

1. **Read [SECURITY.md](SECURITY.md)** for complete security guide
2. **Follow Step 1 below** to secure your API keys
3. **Verify .gitignore is working** before committing

**Failure to do this will expose your Firebase credentials publicly!**

## 🚀 Quick Setup Commands

### Step 1: Secure Your Configuration (CRITICAL!)

**⚠️ BEFORE INITIALIZING GIT - SECURE YOUR API KEYS!**

```bash
# Navigate to your project directory
cd SHED-main

# 1. Backup your current firebase config
copy firebase-config.js firebase-config.backup.js

# 2. Replace with example template
copy firebase-config.example.js firebase-config.js

# 3. Edit firebase-config.js and add your real credentials
# (Open the file and replace placeholder values)

# 4. Create environment file (optional)
copy .env.example .env
# (Edit .env with your real values if using environment variables)
```

### Step 2: Initialize Git Repository

```bash
# Initialize git repository
git init

# Add all files (sensitive files will be ignored by .gitignore)
git add .

# Verify no sensitive files are staged
git status
# Should NOT see: firebase-config.js, .env, or any *.backup files

# Create initial commit
git commit -m "Initial commit: S.H.E.D NGO Website with Firebase integration

Features:
- Complete authentication system (Email/Password + Google)
- Donation platform with Firebase integration
- Volunteer management system
- Contact forms with real-time validation
- Admin dashboard with analytics
- Responsive design with accessibility features
- Built-in testing framework
- Error logging and monitoring
- Production-ready deployment configuration
- Comprehensive security measures"
```

### Step 2: Create GitHub Repository

1. **Go to GitHub.com** and sign in
2. **Click "New repository"** (green button)
3. **Repository settings:**
   - **Name**: `shed-ngo-website`
   - **Description**: `S.H.E.D NGO Website - Society for Human & Environmental Development`
   - **Visibility**: Public (recommended for NGO)
   - **Initialize**: Don't initialize (we already have files)

### Step 3: Connect Local Repository to GitHub

```bash
# Add GitHub remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/shed-ngo-website.git

# Verify remote
git remote -v

# Push to GitHub
git branch -M main
git push -u origin main
```

## 🔧 Complete Setup Script

Copy and paste this script (update YOUR_USERNAME):

```bash
#!/bin/bash

# Navigate to project directory
cd SHED-main

# Initialize git if not already done
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: S.H.E.D NGO Website with Firebase integration

Features:
- Complete authentication system (Email/Password + Google)
- Donation platform with Firebase integration
- Volunteer management system
- Contact forms with real-time validation
- Admin dashboard with analytics
- Responsive design with accessibility features
- Built-in testing framework
- Error logging and monitoring
- Production-ready deployment configuration"

# Add remote (REPLACE YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/shed-ngo-website.git

# Push to GitHub
git branch -M main
git push -u origin main

echo "✅ Repository successfully pushed to GitHub!"
echo "🌐 Visit: https://github.com/YOUR_USERNAME/shed-ngo-website"
```

## 📋 Repository Configuration

### Enable GitHub Features

1. **Go to your repository on GitHub**
2. **Settings tab** → Configure these features:

#### Issues & Projects

- ✅ Enable Issues
- ✅ Enable Projects
- ✅ Enable Wiki (optional)

#### Pages (Free Hosting)

- Go to **Settings** → **Pages**
- Source: **Deploy from a branch**
- Branch: **main** / **(root)**
- Your site will be at: `https://YOUR_USERNAME.github.io/shed-ngo-website`

#### Security

- Go to **Settings** → **Security & analysis**
- ✅ Enable **Dependency graph**
- ✅ Enable **Dependabot alerts**
- ✅ Enable **Dependabot security updates**

### Repository Topics

Add these topics to help people find your project:

- `ngo`
- `donation`
- `volunteer`
- `firebase`
- `charity`
- `nonprofit`
- `javascript`
- `html`
- `css`
- `responsive-design`

## 🔄 Development Workflow

### Daily Development

```bash
# Pull latest changes
git pull origin main

# Create feature branch
git checkout -b feature/your-feature-name

# Make your changes...

# Add and commit changes
git add .
git commit -m "Add: Description of your changes"

# Push feature branch
git push origin feature/your-feature-name

# Create Pull Request on GitHub
```

### Commit Message Guidelines

- `Add:` for new features
- `Fix:` for bug fixes
- `Update:` for improvements
- `Remove:` for removing code
- `Docs:` for documentation

## 🚀 Automated Deployment

### GitHub Actions (Already Configured)

The repository includes GitHub Actions for:

- ✅ Automated testing on pull requests
- ✅ Firebase deployment on main branch pushes
- ✅ Code quality checks

### Firebase Hosting Setup

1. **Generate Firebase service account key**
2. **Add to GitHub Secrets:**
   - Go to **Settings** → **Secrets and variables** → **Actions**
   - Add secret: `FIREBASE_SERVICE_ACCOUNT`
   - Paste your Firebase service account JSON

## 📊 Repository Features

### Issue Templates

- 🐛 **Bug Report Template** - Structured bug reporting
- ✨ **Feature Request Template** - Feature suggestions
- 📋 **Pull Request Template** - Consistent PR format

### Branch Protection

Recommended settings for main branch:

- ✅ Require pull request reviews
- ✅ Require status checks to pass
- ✅ Require branches to be up to date
- ✅ Include administrators

## 🌟 Making Your Repository Stand Out

### README Badges

Your README.md already includes:

- License badge
- Technology badges
- Build status (when CI/CD is set up)

### Repository Description

Use this description:

```
🌍 S.H.E.D NGO Website - Complete donation platform with Firebase integration, volunteer management, and admin dashboard. Built with modern web technologies for social impact.
```

### Website Link

Add your live website URL in the repository settings.

## 📈 Analytics & Insights

### GitHub Insights

Monitor your repository:

- **Insights** tab → **Traffic** (views, clones)
- **Insights** tab → **Community** (health score)
- **Insights** tab → **Contributors** (contribution stats)

### Star & Watch

Encourage users to:

- ⭐ **Star** your repository
- 👁️ **Watch** for updates
- 🍴 **Fork** to contribute

## 🔒 Security Best Practices

### Secrets Management

Never commit:

- Firebase API keys (use environment variables)
- Database passwords
- Third-party API keys
- Personal information

### .gitignore

The repository includes a comprehensive `.gitignore` file.

## 🤝 Community Features

### Discussions

Enable GitHub Discussions for:

- Q&A about the project
- Feature discussions
- Community support

### Sponsors

If accepting donations:

- Enable GitHub Sponsors
- Add funding.yml file

## 📞 Support & Maintenance

### Issue Labels

Create these labels:

- `bug` - Something isn't working
- `enhancement` - New feature or request
- `good first issue` - Good for newcomers
- `help wanted` - Extra attention is needed
- `documentation` - Improvements or additions to documentation

### Milestones

Create milestones for:

- v1.0 - Initial release
- v1.1 - Payment integration
- v2.0 - Mobile app

## ✅ Post-Setup Checklist

After pushing to GitHub:

- [ ] Repository is public and accessible
- [ ] README.md displays correctly
- [ ] All files are committed
- [ ] GitHub Pages is enabled (optional)
- [ ] Issues and Projects are enabled
- [ ] Repository description and topics are set
- [ ] Branch protection rules are configured
- [ ] GitHub Actions workflow is working

## 🎉 You're All Set!

Your S.H.E.D NGO website is now on GitHub with:

- ✅ Professional repository structure
- ✅ Comprehensive documentation
- ✅ Issue and PR templates
- ✅ Automated deployment pipeline
- ✅ Security best practices
- ✅ Community features

**Next Steps:**

1. Share your repository with collaborators
2. Set up Firebase hosting
3. Configure custom domain
4. Start accepting contributions!

---

**Repository URL**: `https://github.com/YOUR_USERNAME/shed-ngo-website`
**Live Demo**: `https://YOUR_USERNAME.github.io/shed-ngo-website`
