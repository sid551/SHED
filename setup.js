// Setup script for the S.H.E.D NGO website
// This script initializes all utilities and sets up the application

import { logger } from "./utils/logger.js";
import { notify } from "./utils/notifications.js";
import { onAuthChange } from "./firebase-config.js";

class ApplicationSetup {
  constructor() {
    this.isInitialized = false;
    this.features = {
      auth: false,
      notifications: false,
      logging: false,
      validation: false,
      testing: false,
    };
  }

  async initialize() {
    if (this.isInitialized) {
      console.log("Application already initialized");
      return;
    }

    console.log("🚀 Initializing S.H.E.D NGO Website...");

    try {
      // Initialize core features
      await this.initializeNotifications();
      await this.initializeLogging();
      await this.initializeAuth();
      await this.initializeValidation();
      await this.initializeTesting();

      // Set up global error handling
      this.setupGlobalErrorHandling();

      // Set up performance monitoring
      this.setupPerformanceMonitoring();

      // Set up accessibility features
      this.setupAccessibility();

      // Mark as initialized
      this.isInitialized = true;

      console.log("✅ Application initialized successfully");
      notify.success("Application loaded successfully!", 3000);

      // Log successful initialization
      logger.logUserAction("app_initialized", {
        features: this.features,
        timestamp: new Date(),
        userAgent: navigator.userAgent,
      });
    } catch (error) {
      console.error("❌ Application initialization failed:", error);
      notify.error(
        "Application failed to load properly. Please refresh the page.",
        10000
      );
      logger.logError(error, { context: "app_initialization" });
    }
  }

  async initializeNotifications() {
    try {
      // Notifications are already initialized by importing
      this.features.notifications = true;
      console.log("✅ Notifications initialized");
    } catch (error) {
      console.error("❌ Notifications initialization failed:", error);
      throw error;
    }
  }

  async initializeLogging() {
    try {
      // Logger is already initialized by importing
      this.features.logging = true;
      console.log("✅ Logging initialized");
    } catch (error) {
      console.error("❌ Logging initialization failed:", error);
      throw error;
    }
  }

  async initializeAuth() {
    try {
      // Set up auth state listener
      onAuthChange((user) => {
        if (user) {
          console.log("User authenticated:", user.email);
          logger.logUserAction("user_authenticated", { userId: user.uid });
          this.updateUIForAuthenticatedUser(user);
        } else {
          console.log("User not authenticated");
          this.updateUIForUnauthenticatedUser();
        }
      });

      this.features.auth = true;
      console.log("✅ Authentication initialized");
    } catch (error) {
      console.error("❌ Authentication initialization failed:", error);
      throw error;
    }
  }

  async initializeValidation() {
    try {
      // Validation is available through imports
      this.features.validation = true;
      console.log("✅ Validation initialized");
    } catch (error) {
      console.error("❌ Validation initialization failed:", error);
      throw error;
    }
  }

  async initializeTesting() {
    try {
      // Only initialize testing in development
      if (
        window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1"
      ) {
        const { createNGOTestSuite } = await import("./utils/testing.js");
        window.runTests = async () => {
          const testSuite = createNGOTestSuite();
          await testSuite.runAllTests();
        };
        this.features.testing = true;
        console.log("✅ Testing utilities initialized (development mode)");
      }
    } catch (error) {
      console.error("❌ Testing initialization failed:", error);
      // Don't throw error for testing - it's not critical
    }
  }

  setupGlobalErrorHandling() {
    // Enhanced error handling
    window.addEventListener("error", (event) => {
      const error = {
        message: event.message,
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno,
        stack: event.error?.stack,
      };

      logger.logError(new Error(event.message), {
        context: "global_error_handler",
        ...error,
      });

      // Show user-friendly error message
      notify.error(
        "An unexpected error occurred. Our team has been notified.",
        5000
      );
    });

    // Handle unhandled promise rejections
    window.addEventListener("unhandledrejection", (event) => {
      logger.logError(new Error(event.reason), {
        context: "unhandled_promise_rejection",
      });

      notify.error("An error occurred while processing your request.", 5000);
    });
  }

  setupPerformanceMonitoring() {
    // Monitor page load performance
    window.addEventListener("load", () => {
      const loadTime =
        performance.timing.loadEventEnd - performance.timing.navigationStart;
      logger.logPerformance("page_load_time", loadTime);

      // Monitor largest contentful paint
      if ("PerformanceObserver" in window) {
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1];
          logger.logPerformance(
            "largest_contentful_paint",
            lastEntry.startTime
          );
        });

        try {
          observer.observe({ entryTypes: ["largest-contentful-paint"] });
        } catch (e) {
          // LCP not supported in this browser
        }
      }
    });

    // Monitor user interactions
    ["click", "scroll", "keydown"].forEach((eventType) => {
      document.addEventListener(
        eventType,
        () => {
          logger.logUserAction(`user_${eventType}`, {
            timestamp: new Date(),
            page: window.location.pathname,
          });
        },
        { passive: true, once: false }
      );
    });
  }

  setupAccessibility() {
    // Add keyboard navigation support
    document.addEventListener("keydown", (event) => {
      // ESC key to close modals
      if (event.key === "Escape") {
        const modals = document.querySelectorAll(".modal, .mobile-menu.active");
        modals.forEach((modal) => {
          if (modal.classList.contains("mobile-menu")) {
            modal.classList.remove("active");
          } else {
            modal.remove();
          }
        });
      }
    });

    // Add focus indicators for keyboard navigation
    const style = document.createElement("style");
    style.textContent = `
      *:focus {
        outline: 2px solid #007bff !important;
        outline-offset: 2px !important;
      }
      
      .sr-only {
        position: absolute !important;
        width: 1px !important;
        height: 1px !important;
        padding: 0 !important;
        margin: -1px !important;
        overflow: hidden !important;
        clip: rect(0, 0, 0, 0) !important;
        white-space: nowrap !important;
        border: 0 !important;
      }
    `;
    document.head.appendChild(style);

    // Add ARIA labels to interactive elements
    this.enhanceAccessibility();
  }

  enhanceAccessibility() {
    // Add ARIA labels to buttons without text
    const buttons = document.querySelectorAll(
      "button:not([aria-label]):not([aria-labelledby])"
    );
    buttons.forEach((button) => {
      const icon = button.querySelector('i[class*="fa-"]');
      if (icon && !button.textContent.trim()) {
        const iconClass = icon.className;
        let label = "Button";

        if (iconClass.includes("fa-bars")) label = "Menu";
        else if (iconClass.includes("fa-times")) label = "Close";
        else if (iconClass.includes("fa-search")) label = "Search";
        else if (iconClass.includes("fa-heart")) label = "Donate";

        button.setAttribute("aria-label", label);
      }
    });

    // Add alt text to images without it
    const images = document.querySelectorAll("img:not([alt])");
    images.forEach((img) => {
      img.setAttribute("alt", "Image");
    });

    // Ensure form labels are properly associated
    const inputs = document.querySelectorAll(
      "input:not([aria-label]):not([aria-labelledby])"
    );
    inputs.forEach((input) => {
      const label = input
        .closest("form")
        ?.querySelector(`label[for="${input.id}"]`);
      if (!label && input.placeholder) {
        input.setAttribute("aria-label", input.placeholder);
      }
    });
  }

  updateUIForAuthenticatedUser(user) {
    // Update login buttons to show logout
    const loginButtons = document.querySelectorAll('a[href*="login.html"]');
    loginButtons.forEach((button) => {
      const logoutBtn = button.querySelector("button") || button;
      logoutBtn.textContent = "Logout";
      logoutBtn.onclick = (e) => {
        e.preventDefault();
        this.handleLogout();
      };
    });

    // Show user info if there's a designated area
    const userInfoArea = document.querySelector(".user-info");
    if (userInfoArea) {
      userInfoArea.innerHTML = `
        <span>Welcome, ${user.displayName || user.email}</span>
        <button onclick="app.handleLogout()" class="btn btn-sm btn-outline-danger">Logout</button>
      `;
    }
  }

  updateUIForUnauthenticatedUser() {
    // Restore login buttons
    const loginButtons = document.querySelectorAll('a[href*="login.html"]');
    loginButtons.forEach((button) => {
      const loginBtn = button.querySelector("button") || button;
      loginBtn.textContent = "Login";
      loginBtn.onclick = null;
    });

    // Clear user info
    const userInfoArea = document.querySelector(".user-info");
    if (userInfoArea) {
      userInfoArea.innerHTML = "";
    }
  }

  async handleLogout() {
    try {
      const { logoutUser } = await import("./firebase-config.js");
      const result = await logoutUser();

      if (result.success) {
        notify.success("Logged out successfully");
        logger.logUserAction("user_logout");

        // Redirect to home page
        if (window.location.pathname.includes("/pages/")) {
          window.location.href = "../index.html";
        } else {
          window.location.reload();
        }
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      notify.error("Error logging out. Please try again.");
      logger.logError(error, { context: "logout_error" });
    }
  }

  // Public method to check if app is ready
  isReady() {
    return this.isInitialized;
  }

  // Public method to get feature status
  getFeatureStatus() {
    return { ...this.features };
  }
}

// Create global app instance
const app = new ApplicationSetup();

// Initialize when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => app.initialize());
} else {
  app.initialize();
}

// Make app available globally for debugging
window.app = app;

// Export for module usage
export default app;
