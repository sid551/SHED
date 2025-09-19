import {
  registerUser,
  loginUser,
  signInWithGoogle,
  logoutUser,
  onAuthChange,
} from "./firebase-config.js";

// Show loading state
function showLoading(button) {
  button.disabled = true;
  button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
}

// Hide loading state
function hideLoading(button, originalText) {
  button.disabled = false;
  button.innerHTML = originalText;
}

// Show error message
function showError(message) {
  // Remove existing error messages
  const existingError = document.querySelector(".error-message");
  if (existingError) {
    existingError.remove();
  }

  const errorDiv = document.createElement("div");
  errorDiv.className = "error-message";
  errorDiv.style.cssText = `
    background-color: #fee;
    color: #c33;
    padding: 10px;
    border-radius: 5px;
    margin: 10px 0;
    border: 1px solid #fcc;
  `;
  errorDiv.textContent = message;

  const form = document.querySelector(".form");
  form.insertBefore(errorDiv, form.firstChild);

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (errorDiv.parentNode) {
      errorDiv.remove();
    }
  }, 5000);
}

// Show success message
function showSuccess(message) {
  const successDiv = document.createElement("div");
  successDiv.className = "success-message";
  successDiv.style.cssText = `
    background-color: #efe;
    color: #363;
    padding: 10px;
    border-radius: 5px;
    margin: 10px 0;
    border: 1px solid #cfc;
  `;
  successDiv.textContent = message;

  const form = document.querySelector(".form");
  form.insertBefore(successDiv, form.firstChild);

  // Auto remove after 3 seconds
  setTimeout(() => {
    if (successDiv.parentNode) {
      successDiv.remove();
    }
  }, 3000);
}

// Register function
window.registerUser = async function (event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const submitButton = event.target.querySelector(".button-submit");

  // Validation
  if (password !== confirmPassword) {
    showError("Passwords do not match");
    return;
  }

  if (password.length < 6) {
    showError("Password must be at least 6 characters long");
    return;
  }

  showLoading(submitButton);

  const result = await registerUser(email, password);

  if (result.success) {
    showSuccess("Account created successfully! Redirecting...");
    setTimeout(() => {
      window.location.href = "../index.html";
    }, 2000);
  } else {
    hideLoading(submitButton, "Register");
    showError(result.error);
  }
};

// Login function
window.login = async function (event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const submitButton = event.target.querySelector(".button-submit");

  showLoading(submitButton);

  const result = await loginUser(email, password);

  if (result.success) {
    showSuccess("Login successful! Redirecting...");
    setTimeout(() => {
      window.location.href = "../index.html";
    }, 2000);
  } else {
    hideLoading(submitButton, "Sign In");
    showError(result.error);
  }
};

// Google Sign In
window.googleSignIn = async function () {
  const result = await signInWithGoogle();

  if (result.success) {
    showSuccess("Google sign in successful! Redirecting...");
    setTimeout(() => {
      window.location.href = "../index.html";
    }, 2000);
  } else {
    showError(result.error);
  }
};

// Google Sign Up (same as sign in for Google)
window.googleSignUp = window.googleSignIn;

// Logout function
window.logout = async function () {
  const result = await logoutUser();

  if (result.success) {
    window.location.href = "pages/login.html";
  } else {
    console.error("Logout failed:", result.error);
  }
};

// Check auth state and update UI
function updateAuthUI(user) {
  const loginButton = document.querySelector('a[href="pages/login.html"]');
  const loginButtonMobile = document.querySelector(
    '.mobile-menu a[href="pages/login.html"]'
  );

  if (user) {
    // User is logged in
    if (loginButton) {
      loginButton.innerHTML =
        '<button type="button" class="navBtn btn btn-outline-danger" onclick="logout()">Logout</button>';
      loginButton.href = "#";
    }
    if (loginButtonMobile) {
      loginButtonMobile.innerHTML =
        '<button type="button" class="navBtn btn btn-outline-danger" onclick="logout()">Logout</button>';
      loginButtonMobile.href = "#";
    }
  } else {
    // User is not logged in
    if (loginButton) {
      loginButton.innerHTML =
        '<button type="button" class="navBtn btn btn-outline-danger">Login</button>';
      loginButton.href = "pages/login.html";
    }
    if (loginButtonMobile) {
      loginButtonMobile.innerHTML =
        '<button type="button" class="navBtn btn btn-outline-danger">Login</button>';
      loginButtonMobile.href = "pages/login.html";
    }
  }
}

// Initialize auth state listener
document.addEventListener("DOMContentLoaded", () => {
  onAuthChange((user) => {
    updateAuthUI(user);
  });
});
