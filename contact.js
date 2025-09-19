import {
  addContactMessage,
  addVolunteer,
  onAuthChange,
} from "./firebase-config.js";

// Show loading state
function showLoading(button) {
  button.disabled = true;
  const originalText = button.textContent;
  button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  return originalText;
}

// Hide loading state
function hideLoading(button, originalText) {
  button.disabled = false;
  button.innerHTML = originalText;
}

// Show message
function showMessage(message, type = "success") {
  // Remove existing messages
  const existingMessage = document.querySelector(".form-message");
  if (existingMessage) {
    existingMessage.remove();
  }

  const messageDiv = document.createElement("div");
  messageDiv.className = `form-message ${type}`;
  messageDiv.style.cssText = `
    padding: 15px;
    margin: 15px 0;
    border-radius: 5px;
    font-weight: bold;
    ${
      type === "success"
        ? "background-color: #d4edda; color: #155724; border: 1px solid #c3e6cb;"
        : "background-color: #f8d7da; color: #721c24; border: 1px solid #f5c6cb;"
    }
  `;
  messageDiv.textContent = message;

  const form = document.getElementById("contactForm");
  form.insertBefore(messageDiv, form.firstChild);

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (messageDiv.parentNode) {
      messageDiv.remove();
    }
  }, 5000);
}

// Enhanced contact form submission
async function handleContactForm(event) {
  event.preventDefault();

  const form = event.target;
  const submitButton = form.querySelector('button[type="submit"]');
  const originalText = showLoading(submitButton);

  // Get form data
  const formData = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    subject: document.getElementById("subject").value.trim(),
    message: document.getElementById("message").value.trim(),
  };

  try {
    // Save message to Firebase
    const result = await addContactMessage(formData);

    if (result.success) {
      showMessage("Thank you for your message! We will get back to you soon.");
      form.reset();

      // Reset border colors
      const inputs = form.querySelectorAll("input, textarea");
      inputs.forEach((input) => {
        input.style.borderColor = "";
      });

      // Clear error messages
      const errors = form.querySelectorAll(".error");
      errors.forEach((error) => {
        error.textContent = "";
      });
    } else {
      throw new Error(result.error);
    }
  } catch (error) {
    showMessage(
      "There was an error sending your message. Please try again.",
      "error"
    );
    console.error("Contact form error:", error);
  } finally {
    hideLoading(submitButton, originalText);
  }
}

// Newsletter subscription
async function handleNewsletterSubscription(event) {
  event.preventDefault();

  const form = event.target;
  const emailInput = form.querySelector('input[type="email"]');
  const submitButton = form.querySelector('button[type="submit"]');
  const email = emailInput.value.trim();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showNewsletterMessage("Please enter a valid email address.", "error");
    return;
  }

  const originalText = showLoading(submitButton);

  try {
    // Save newsletter subscription
    const result = await addContactMessage({
      email: email,
      type: "newsletter_subscription",
      message: "Newsletter subscription request",
    });

    if (result.success) {
      showNewsletterMessage("Successfully subscribed to our newsletter!");
      emailInput.value = "";
    } else {
      throw new Error(result.error);
    }
  } catch (error) {
    showNewsletterMessage(
      "There was an error with your subscription. Please try again.",
      "error"
    );
    console.error("Newsletter subscription error:", error);
  } finally {
    hideLoading(submitButton, originalText);
  }
}

// Show newsletter message
function showNewsletterMessage(message, type = "success") {
  const newsletter = document.querySelector(".newsletter");

  // Remove existing message
  const existingMessage = newsletter.querySelector(".newsletter-message");
  if (existingMessage) {
    existingMessage.remove();
  }

  const messageDiv = document.createElement("div");
  messageDiv.className = `newsletter-message ${type}`;
  messageDiv.style.cssText = `
    padding: 10px;
    margin: 10px 0;
    border-radius: 5px;
    font-weight: bold;
    text-align: center;
    ${
      type === "success"
        ? "background-color: #d4edda; color: #155724; border: 1px solid #c3e6cb;"
        : "background-color: #f8d7da; color: #721c24; border: 1px solid #f5c6cb;"
    }
  `;
  messageDiv.textContent = message;

  newsletter.appendChild(messageDiv);

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (messageDiv.parentNode) {
      messageDiv.remove();
    }
  }, 5000);
}

// Volunteer signup functionality
async function handleVolunteerSignup(cardElement) {
  const cardTitle = cardElement.querySelector("h4").textContent;

  // Simple prompt for volunteer info (in a real app, you'd have a proper form)
  const name = prompt("Enter your full name:");
  const email = prompt("Enter your email address:");
  const phone = prompt("Enter your phone number:");

  if (!name || !email || !phone) {
    alert("Please provide all required information.");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  try {
    const volunteerData = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      interest: cardTitle,
      status: "pending",
    };

    const result = await addVolunteer(volunteerData);

    if (result.success) {
      alert(
        "Thank you for your interest in volunteering! We will contact you soon."
      );
    } else {
      throw new Error(result.error);
    }
  } catch (error) {
    alert(
      "There was an error processing your volunteer application. Please try again."
    );
    console.error("Volunteer signup error:", error);
  }
}

// Initialize contact page functionality
document.addEventListener("DOMContentLoaded", () => {
  // Enhanced contact form
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", handleContactForm);
  }

  // Newsletter subscription
  const newsletterForm = document.querySelector(".newsletter form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", handleNewsletterSubscription);
  }

  // Volunteer signup cards
  const infoCards = document.querySelectorAll(".info-card");
  infoCards.forEach((card) => {
    const link = card.querySelector("a");
    if (link) {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        handleVolunteerSignup(card);
      });
    }
  });

  // Check auth state
  onAuthChange((user) => {
    // Update UI based on auth state if needed
  });
});
