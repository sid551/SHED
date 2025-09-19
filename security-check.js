#!/usr/bin/env node

// Security Check Script for S.H.E.D NGO Website
// Run this before pushing to GitHub to ensure no sensitive data is exposed

const fs = require("fs");
const path = require("path");

console.log("🔒 Running Security Check for S.H.E.D NGO Website...\n");

// Files that should be ignored by git
const sensitiveFiles = [
  "firebase-config.js",
  ".env",
  ".env.local",
  ".env.production",
  "firebase-config.backup.js",
  "config/firebase.js",
  "api-keys.js",
  "secrets.js",
];

// Patterns that indicate sensitive data
const sensitivePatterns = [
  /AIzaSy[A-Za-z0-9_-]{33}/g, // Firebase API Key pattern
  /sk_live_[A-Za-z0-9]{24}/g, // Stripe live secret key
  /pk_live_[A-Za-z0-9]{24}/g, // Stripe live public key
  /rk_live_[A-Za-z0-9]{24}/g, // Razorpay live key
  /password\s*[:=]\s*["'][^"']+["']/gi,
  /secret\s*[:=]\s*["'][^"']+["']/gi,
  /token\s*[:=]\s*["'][^"']+["']/gi,
];

let hasIssues = false;

// Check if sensitive files exist and are not in .gitignore
function checkSensitiveFiles() {
  console.log("📁 Checking for sensitive files...");

  let gitignoreContent = "";
  try {
    gitignoreContent = fs.readFileSync(".gitignore", "utf8");
  } catch (error) {
    console.log("❌ .gitignore file not found!");
    hasIssues = true;
    return;
  }

  for (const file of sensitiveFiles) {
    if (fs.existsSync(file)) {
      if (!gitignoreContent.includes(file)) {
        console.log(`❌ CRITICAL: ${file} exists but is NOT in .gitignore!`);
        hasIssues = true;
      } else {
        console.log(`✅ ${file} is properly ignored`);
      }
    }
  }
}

// Check for sensitive patterns in tracked files
function checkForSensitivePatterns() {
  console.log("\n🔍 Scanning files for sensitive patterns...");

  const filesToCheck = [
    "index.html",
    "app.js",
    "auth.js",
    "donation.js",
    "contact.js",
    "admin.js",
    "setup.js",
  ];

  for (const file of filesToCheck) {
    if (fs.existsSync(file)) {
      const content = fs.readFileSync(file, "utf8");

      for (const pattern of sensitivePatterns) {
        const matches = content.match(pattern);
        if (matches) {
          console.log(`❌ CRITICAL: Sensitive data found in ${file}:`);
          matches.forEach((match) => {
            console.log(`   - ${match.substring(0, 10)}...`);
          });
          hasIssues = true;
        }
      }
    }
  }

  if (!hasIssues) {
    console.log("✅ No sensitive patterns found in tracked files");
  }
}

// Check if firebase-config.js contains real credentials
function checkFirebaseConfig() {
  console.log("\n🔥 Checking Firebase configuration...");

  if (fs.existsSync("firebase-config.js")) {
    const content = fs.readFileSync("firebase-config.js", "utf8");

    // Check if it contains placeholder text
    if (
      content.includes("your-api-key-here") ||
      content.includes("your-project-id")
    ) {
      console.log("✅ firebase-config.js appears to use placeholder values");
    } else if (content.includes("AIzaSy")) {
      console.log(
        "❌ CRITICAL: firebase-config.js contains real API keys and should be in .gitignore!"
      );
      hasIssues = true;
    }
  } else {
    console.log(
      "⚠️  firebase-config.js not found - make sure it exists with your credentials"
    );
  }

  // Check if example file exists
  if (fs.existsSync("firebase-config.example.js")) {
    console.log(
      "✅ firebase-config.example.js exists (good for documentation)"
    );
  } else {
    console.log(
      "⚠️  firebase-config.example.js not found - consider creating it for documentation"
    );
  }
}

// Check git status
function checkGitStatus() {
  console.log("\n📋 Git status check...");

  const { execSync } = require("child_process");

  try {
    // Check if git is initialized
    execSync("git status", { stdio: "pipe" });

    // Get list of files to be committed
    const stagedFiles = execSync("git diff --cached --name-only", {
      encoding: "utf8",
    });

    if (stagedFiles.trim()) {
      console.log("📝 Files staged for commit:");
      stagedFiles
        .trim()
        .split("\n")
        .forEach((file) => {
          if (sensitiveFiles.includes(file)) {
            console.log(
              `❌ CRITICAL: ${file} is staged but should be ignored!`
            );
            hasIssues = true;
          } else {
            console.log(`   - ${file}`);
          }
        });
    } else {
      console.log("ℹ️  No files currently staged for commit");
    }
  } catch (error) {
    console.log("ℹ️  Git not initialized or no git repository found");
  }
}

// Main security check
function runSecurityCheck() {
  checkSensitiveFiles();
  checkForSensitivePatterns();
  checkFirebaseConfig();
  checkGitStatus();

  console.log("\n" + "=".repeat(50));

  if (hasIssues) {
    console.log("❌ SECURITY CHECK FAILED!");
    console.log("\n🚨 CRITICAL ISSUES FOUND:");
    console.log("   - Sensitive data may be exposed");
    console.log("   - DO NOT push to GitHub until issues are resolved");
    console.log("\n📖 Next steps:");
    console.log("   1. Read SECURITY.md for detailed instructions");
    console.log("   2. Move sensitive files to .gitignore");
    console.log("   3. Remove sensitive data from tracked files");
    console.log("   4. Run this script again to verify");
    console.log(
      "\n🔒 Your Firebase credentials and sensitive data must be protected!"
    );
    process.exit(1);
  } else {
    console.log("✅ SECURITY CHECK PASSED!");
    console.log("\n🎉 Your repository appears to be secure:");
    console.log("   - No sensitive files will be committed");
    console.log("   - No sensitive patterns found in code");
    console.log("   - Firebase configuration is properly handled");
    console.log("\n🚀 You can safely push to GitHub!");
    console.log("\n💡 Remember to:");
    console.log("   - Keep your .env and firebase-config.js files local");
    console.log("   - Use environment variables in production");
    console.log("   - Regularly update your dependencies");
    console.log("   - Monitor your Firebase usage and security");
  }
}

// Run the security check
runSecurityCheck();
