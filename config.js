// Secure Configuration Management
// This file handles environment variables and configuration loading

class ConfigManager {
  constructor() {
    this.config = {};
    this.isProduction = this.getEnvironment() === "production";
    this.isDevelopment = this.getEnvironment() === "development";
    this.loadConfiguration();
  }

  // Get current environment
  getEnvironment() {
    // Check various environment indicators
    if (typeof process !== "undefined" && process.env && process.env.NODE_ENV) {
      return process.env.NODE_ENV;
    }

    // Browser environment detection
    const hostname = window.location.hostname;
    if (
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname.includes("localhost")
    ) {
      return "development";
    }

    if (hostname.includes("staging") || hostname.includes("test")) {
      return "staging";
    }

    return "production";
  }

  // Load configuration based on environment
  loadConfiguration() {
    if (this.isDevelopment) {
      this.loadDevelopmentConfig();
    } else {
      this.loadProductionConfig();
    }
  }

  // Development configuration (loads from firebase-config.js)
  loadDevelopmentConfig() {
    console.log("🔧 Loading development configuration...");

    // In development, we'll use the firebase-config.js file
    // This allows for easy local development
    this.config = {
      environment: "development",
      firebase: {
        // These will be loaded from firebase-config.js
        // This is just a placeholder structure
        apiKey: null,
        authDomain: null,
        projectId: null,
        storageBucket: null,
        messagingSenderId: null,
        appId: null,
        measurementId: null,
      },
      features: {
        enableGoogleSignin: true,
        enableDonationTracking: true,
        enableVolunteerManagement: true,
        enableAnalytics: true,
        enableErrorLogging: true,
        enableTesting: true,
      },
      admin: {
        emails: ["admin@shed.org", "melwindsouza@gmail.com"], // Default admin emails
      },
      api: {
        baseUrl: "http://localhost:8000",
        timeout: 10000,
      },
    };
  }

  // Production configuration (loads from environment variables)
  loadProductionConfig() {
    console.log("🚀 Loading production configuration...");

    this.config = {
      environment: "production",
      firebase: {
        apiKey: this.getEnvVar("FIREBASE_API_KEY"),
        authDomain: this.getEnvVar("FIREBASE_AUTH_DOMAIN"),
        projectId: this.getEnvVar("FIREBASE_PROJECT_ID"),
        storageBucket: this.getEnvVar("FIREBASE_STORAGE_BUCKET"),
        messagingSenderId: this.getEnvVar("FIREBASE_MESSAGING_SENDER_ID"),
        appId: this.getEnvVar("FIREBASE_APP_ID"),
        measurementId: this.getEnvVar("FIREBASE_MEASUREMENT_ID"),
      },
      features: {
        enableGoogleSignin: this.getBooleanEnvVar("ENABLE_GOOGLE_SIGNIN", true),
        enableDonationTracking: this.getBooleanEnvVar(
          "ENABLE_DONATION_TRACKING",
          true
        ),
        enableVolunteerManagement: this.getBooleanEnvVar(
          "ENABLE_VOLUNTEER_MANAGEMENT",
          true
        ),
        enableAnalytics: this.getBooleanEnvVar("ENABLE_ANALYTICS", true),
        enableErrorLogging: this.getBooleanEnvVar("ENABLE_ERROR_LOGGING", true),
        enableTesting: false, // Disabled in production
      },
      admin: {
        emails: this.getArrayEnvVar("ADMIN_EMAILS", ["admin@shed.org"]),
      },
      api: {
        baseUrl: window.location.origin,
        timeout: 15000,
      },
    };
  }

  // Get environment variable (works in both Node.js and browser)
  getEnvVar(name, defaultValue = null) {
    // Node.js environment
    if (typeof process !== "undefined" && process.env) {
      return process.env[name] || defaultValue;
    }

    // Browser environment - check for meta tags or global variables
    const metaTag = document.querySelector(
      `meta[name="env-${name.toLowerCase()}"]`
    );
    if (metaTag) {
      return metaTag.getAttribute("content") || defaultValue;
    }

    // Check global window object
    if (typeof window !== "undefined" && window.ENV && window.ENV[name]) {
      return window.ENV[name];
    }

    return defaultValue;
  }

  // Get boolean environment variable
  getBooleanEnvVar(name, defaultValue = false) {
    const value = this.getEnvVar(name, defaultValue.toString());
    return value === "true" || value === "1" || value === "yes";
  }

  // Get array environment variable (comma-separated)
  getArrayEnvVar(name, defaultValue = []) {
    const value = this.getEnvVar(name);
    if (!value) return defaultValue;
    return value
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item.length > 0);
  }

  // Get configuration value
  get(path, defaultValue = null) {
    const keys = path.split(".");
    let current = this.config;

    for (const key of keys) {
      if (current && typeof current === "object" && key in current) {
        current = current[key];
      } else {
        return defaultValue;
      }
    }

    return current;
  }

  // Check if feature is enabled
  isFeatureEnabled(featureName) {
    return this.get(`features.${featureName}`, false);
  }

  // Get Firebase configuration
  getFirebaseConfig() {
    return this.get("firebase", {});
  }

  // Get admin emails
  getAdminEmails() {
    return this.get("admin.emails", []);
  }

  // Validate configuration
  validateConfig() {
    const errors = [];

    // Validate Firebase config
    const firebaseConfig = this.getFirebaseConfig();
    const requiredFirebaseFields = ["apiKey", "authDomain", "projectId"];

    for (const field of requiredFirebaseFields) {
      if (!firebaseConfig[field]) {
        errors.push(`Missing Firebase configuration: ${field}`);
      }
    }

    // Validate admin emails
    const adminEmails = this.getAdminEmails();
    if (!adminEmails || adminEmails.length === 0) {
      errors.push("No admin emails configured");
    }

    if (errors.length > 0) {
      console.error("❌ Configuration validation failed:", errors);
      return false;
    }

    console.log("✅ Configuration validation passed");
    return true;
  }

  // Get configuration summary (safe for logging)
  getConfigSummary() {
    return {
      environment: this.config.environment,
      features: this.config.features,
      hasFirebaseConfig: !!this.config.firebase?.apiKey,
      adminEmailCount: this.config.admin?.emails?.length || 0,
      apiBaseUrl: this.config.api?.baseUrl,
    };
  }
}

// Create global configuration instance
const config = new ConfigManager();

// Validate configuration on load
config.validateConfig();

// Log configuration summary in development
if (config.isDevelopment) {
  console.log("🔧 Configuration Summary:", config.getConfigSummary());
}

// Export configuration instance
export default config;

// Export commonly used functions
export const getConfig = (path, defaultValue) => config.get(path, defaultValue);
export const isFeatureEnabled = (featureName) =>
  config.isFeatureEnabled(featureName);
export const getFirebaseConfig = () => config.getFirebaseConfig();
export const getAdminEmails = () => config.getAdminEmails();
export const isProduction = () => config.isProduction;
export const isDevelopment = () => config.isDevelopment;
