// Error logging and analytics utility
import {
  addDoc,
  collection,
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { db, auth } from "../firebase-config.js";

class Logger {
  constructor() {
    this.isDevelopment =
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1";
  }

  // Log errors to console and Firebase
  async logError(error, context = {}) {
    const errorData = {
      message: error.message || "Unknown error",
      stack: error.stack || "",
      timestamp: new Date(),
      url: window.location.href,
      userAgent: navigator.userAgent,
      userId: auth.currentUser?.uid || "anonymous",
      context: context,
      level: "error",
    };

    // Always log to console in development
    if (this.isDevelopment) {
      console.error("Error logged:", errorData);
    }

    try {
      // Log to Firebase for production monitoring
      await addDoc(collection(db, "error_logs"), errorData);
    } catch (firestoreError) {
      console.error("Failed to log error to Firebase:", firestoreError);
    }
  }

  // Log user actions for analytics
  async logUserAction(action, data = {}) {
    const actionData = {
      action,
      data,
      timestamp: new Date(),
      userId: auth.currentUser?.uid || "anonymous",
      url: window.location.href,
      level: "info",
    };

    if (this.isDevelopment) {
      console.log("User action:", actionData);
    }

    try {
      await addDoc(collection(db, "user_actions"), actionData);
    } catch (error) {
      console.error("Failed to log user action:", error);
    }
  }

  // Log performance metrics
  logPerformance(metric, value, context = {}) {
    const performanceData = {
      metric,
      value,
      context,
      timestamp: new Date(),
      url: window.location.href,
    };

    if (this.isDevelopment) {
      console.log("Performance metric:", performanceData);
    }

    // Store performance data locally for batch sending
    const perfData = JSON.parse(localStorage.getItem("perfMetrics") || "[]");
    perfData.push(performanceData);

    // Keep only last 50 metrics
    if (perfData.length > 50) {
      perfData.splice(0, perfData.length - 50);
    }

    localStorage.setItem("perfMetrics", JSON.stringify(perfData));
  }

  // Send performance metrics to Firebase (batch)
  async sendPerformanceMetrics() {
    const perfData = JSON.parse(localStorage.getItem("perfMetrics") || "[]");

    if (perfData.length === 0) return;

    try {
      await addDoc(collection(db, "performance_metrics"), {
        metrics: perfData,
        timestamp: new Date(),
        userId: auth.currentUser?.uid || "anonymous",
      });

      // Clear local storage after successful send
      localStorage.removeItem("perfMetrics");
    } catch (error) {
      console.error("Failed to send performance metrics:", error);
    }
  }
}

// Create global logger instance
export const logger = new Logger();

// Global error handler
window.addEventListener("error", (event) => {
  logger.logError(event.error, {
    filename: event.filename,
    lineno: event.lineno,
    colno: event.colno,
    type: "javascript_error",
  });
});

// Unhandled promise rejection handler
window.addEventListener("unhandledrejection", (event) => {
  logger.logError(new Error(event.reason), {
    type: "unhandled_promise_rejection",
  });
});

// Performance monitoring
window.addEventListener("load", () => {
  // Log page load time
  const loadTime =
    performance.timing.loadEventEnd - performance.timing.navigationStart;
  logger.logPerformance("page_load_time", loadTime, {
    page: window.location.pathname,
  });

  // Send any pending performance metrics
  setTimeout(() => {
    logger.sendPerformanceMetrics();
  }, 5000);
});
