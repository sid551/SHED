// Testing utilities for the NGO website
import { auth, db } from "../firebase-config.js";
import { notify } from "./notifications.js";
import { logger } from "./logger.js";

export class TestRunner {
  constructor() {
    this.tests = [];
    this.results = [];
  }

  // Add a test
  addTest(name, testFunction, description = "") {
    this.tests.push({
      name,
      testFunction,
      description,
      status: "pending",
    });
  }

  // Run all tests
  async runAllTests() {
    console.log("🧪 Starting test suite...");
    notify.info("Running tests...", 10000);

    this.results = [];

    for (const test of this.tests) {
      try {
        console.log(`Running test: ${test.name}`);
        const startTime = performance.now();

        await test.testFunction();

        const endTime = performance.now();
        const duration = endTime - startTime;

        test.status = "passed";
        this.results.push({
          name: test.name,
          status: "passed",
          duration: Math.round(duration),
          description: test.description,
        });

        console.log(`✅ ${test.name} - PASSED (${Math.round(duration)}ms)`);
      } catch (error) {
        test.status = "failed";
        this.results.push({
          name: test.name,
          status: "failed",
          error: error.message,
          description: test.description,
        });

        console.error(`❌ ${test.name} - FAILED: ${error.message}`);
        logger.logError(error, {
          context: "test_failure",
          testName: test.name,
        });
      }
    }

    this.displayResults();
  }

  // Display test results
  displayResults() {
    const passed = this.results.filter((r) => r.status === "passed").length;
    const failed = this.results.filter((r) => r.status === "failed").length;
    const total = this.results.length;

    console.log(
      `\n📊 Test Results: ${passed}/${total} passed, ${failed} failed`
    );

    if (failed === 0) {
      notify.success(`All tests passed! (${passed}/${total})`, 8000);
    } else {
      notify.warning(
        `${failed} tests failed. Check console for details.`,
        10000
      );
    }

    // Create detailed results display
    this.createResultsModal();
  }

  // Create modal to display results
  createResultsModal() {
    const modal = document.createElement("div");
    modal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0,0,0,0.8);
      z-index: 10001;
      display: flex;
      align-items: center;
      justify-content: center;
    `;

    const content = document.createElement("div");
    content.style.cssText = `
      background: white;
      padding: 30px;
      border-radius: 10px;
      max-width: 600px;
      max-height: 80vh;
      overflow-y: auto;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    `;

    const passed = this.results.filter((r) => r.status === "passed").length;
    const failed = this.results.filter((r) => r.status === "failed").length;

    content.innerHTML = `
      <div style="display: flex; justify-content: between; align-items: center; margin-bottom: 20px;">
        <h2 style="margin: 0; color: #333;">Test Results</h2>
        <button onclick="this.closest('.modal').remove()" style="
          background: none;
          border: none;
          font-size: 24px;
          cursor: pointer;
          color: #666;
          margin-left: auto;
        ">&times;</button>
      </div>
      
      <div style="margin-bottom: 20px;">
        <div style="display: flex; gap: 20px;">
          <div style="text-align: center;">
            <div style="font-size: 24px; font-weight: bold; color: #28a745;">${passed}</div>
            <div style="color: #666;">Passed</div>
          </div>
          <div style="text-align: center;">
            <div style="font-size: 24px; font-weight: bold; color: #dc3545;">${failed}</div>
            <div style="color: #666;">Failed</div>
          </div>
          <div style="text-align: center;">
            <div style="font-size: 24px; font-weight: bold; color: #333;">${
              this.results.length
            }</div>
            <div style="color: #666;">Total</div>
          </div>
        </div>
      </div>
      
      <div style="max-height: 400px; overflow-y: auto;">
        ${this.results
          .map(
            (result) => `
          <div style="
            padding: 10px;
            margin: 5px 0;
            border-left: 4px solid ${
              result.status === "passed" ? "#28a745" : "#dc3545"
            };
            background: ${result.status === "passed" ? "#f8f9fa" : "#fff5f5"};
            border-radius: 4px;
          ">
            <div style="font-weight: bold; color: #333;">
              ${result.status === "passed" ? "✅" : "❌"} ${result.name}
              ${
                result.duration
                  ? `<span style="color: #666; font-weight: normal;">(${result.duration}ms)</span>`
                  : ""
              }
            </div>
            ${
              result.description
                ? `<div style="color: #666; font-size: 14px; margin-top: 5px;">${result.description}</div>`
                : ""
            }
            ${
              result.error
                ? `<div style="color: #dc3545; font-size: 14px; margin-top: 5px;">Error: ${result.error}</div>`
                : ""
            }
          </div>
        `
          )
          .join("")}
      </div>
    `;

    modal.appendChild(content);
    modal.className = "modal";
    document.body.appendChild(modal);

    // Close on background click
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });
  }
}

// Create test suite for the NGO website
export function createNGOTestSuite() {
  const testRunner = new TestRunner();

  // Test Firebase connection
  testRunner.addTest(
    "Firebase Connection",
    async () => {
      if (!auth || !db) {
        throw new Error("Firebase not initialized");
      }

      // Test auth state
      return new Promise((resolve, reject) => {
        const unsubscribe = auth.onAuthStateChanged((user) => {
          unsubscribe();
          resolve();
        }, reject);
      });
    },
    "Verify Firebase authentication and database connection"
  );

  // Test form validation
  testRunner.addTest(
    "Form Validation",
    async () => {
      const { Validator } = await import("./validation.js");

      // Test email validation
      const emailTest = Validator.email("test@example.com");
      if (!emailTest.isValid) throw new Error("Email validation failed");

      const invalidEmailTest = Validator.email("invalid-email");
      if (invalidEmailTest.isValid)
        throw new Error("Invalid email passed validation");

      // Test phone validation
      const phoneTest = Validator.phone("+1234567890");
      if (!phoneTest.isValid) throw new Error("Phone validation failed");
    },
    "Test form validation functions"
  );

  // Test notification system
  testRunner.addTest(
    "Notification System",
    async () => {
      const { notify } = await import("./notifications.js");

      // Test notification creation
      const notification = notify.info("Test notification", 1000);
      if (!notification) throw new Error("Notification not created");

      // Wait for notification to appear
      await new Promise((resolve) => setTimeout(resolve, 100));

      if (!document.querySelector(".notification")) {
        throw new Error("Notification not displayed");
      }
    },
    "Test notification display and management"
  );

  // Test DOM elements
  testRunner.addTest(
    "DOM Elements",
    async () => {
      const requiredElements = [
        ".main", // Header
        ".navbar", // Navigation
        ".mobile-menu", // Mobile menu
      ];

      for (const selector of requiredElements) {
        const element = document.querySelector(selector);
        if (!element) {
          throw new Error(`Required element not found: ${selector}`);
        }
      }
    },
    "Verify required DOM elements exist"
  );

  // Test responsive design
  testRunner.addTest(
    "Responsive Design",
    async () => {
      const originalWidth = window.innerWidth;

      // Test mobile breakpoint
      Object.defineProperty(window, "innerWidth", {
        writable: true,
        configurable: true,
        value: 768,
      });

      window.dispatchEvent(new Event("resize"));

      // Check if mobile menu exists
      const mobileMenu = document.querySelector(".mobile-menu");
      if (!mobileMenu) {
        throw new Error("Mobile menu not found");
      }

      // Restore original width
      Object.defineProperty(window, "innerWidth", {
        writable: true,
        configurable: true,
        value: originalWidth,
      });
    },
    "Test responsive design elements"
  );

  // Test navigation
  testRunner.addTest(
    "Navigation Links",
    async () => {
      const navLinks = document.querySelectorAll(".navbar a, .mobile-menu a");

      if (navLinks.length === 0) {
        throw new Error("No navigation links found");
      }

      for (const link of navLinks) {
        const href = link.getAttribute("href");
        if (!href || href === "#") {
          throw new Error(`Invalid navigation link: ${link.textContent}`);
        }
      }
    },
    "Verify navigation links are properly configured"
  );

  // Test local storage
  testRunner.addTest(
    "Local Storage",
    async () => {
      const testKey = "test_key";
      const testValue = "test_value";

      // Test write
      localStorage.setItem(testKey, testValue);

      // Test read
      const retrievedValue = localStorage.getItem(testKey);
      if (retrievedValue !== testValue) {
        throw new Error("Local storage read/write failed");
      }

      // Cleanup
      localStorage.removeItem(testKey);
    },
    "Test local storage functionality"
  );

  // Test performance
  testRunner.addTest(
    "Page Performance",
    async () => {
      const loadTime =
        performance.timing.loadEventEnd - performance.timing.navigationStart;

      if (loadTime > 5000) {
        throw new Error(`Page load time too slow: ${loadTime}ms`);
      }

      // Test image loading
      const images = document.querySelectorAll("img");
      let loadedImages = 0;

      for (const img of images) {
        if (img.complete && img.naturalHeight !== 0) {
          loadedImages++;
        }
      }

      if (images.length > 0 && loadedImages === 0) {
        throw new Error("No images loaded successfully");
      }
    },
    "Test page performance metrics"
  );

  return testRunner;
}

// Auto-run tests in development
if (
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1"
) {
  // Add test button to page
  document.addEventListener("DOMContentLoaded", () => {
    const testButton = document.createElement("button");
    testButton.textContent = "🧪 Run Tests";
    testButton.style.cssText = `
      position: fixed;
      bottom: 20px;
      left: 20px;
      z-index: 1000;
      background: #007bff;
      color: white;
      border: none;
      padding: 10px 15px;
      border-radius: 5px;
      cursor: pointer;
      font-size: 14px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    `;

    testButton.addEventListener("click", async () => {
      const testSuite = createNGOTestSuite();
      await testSuite.runAllTests();
    });

    document.body.appendChild(testButton);
  });
}
