import { addDonation, onAuthChange } from "./firebase-config.js";
import { notify } from "./utils/notifications.js";
import { logger } from "./utils/logger.js";
import { Validator, donationValidationRules } from "./utils/validation.js";

// Show loading state
function showLoading(button) {
  button.disabled = true;
  button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
}

// Hide loading state
function hideLoading(button, originalText) {
  button.disabled = false;
  button.innerHTML = originalText;
}

// Show message (using new notification system)
function showMessage(message, type = "success") {
  if (type === "success") {
    notify.success(message);
  } else {
    notify.error(message);
  }
}

// Validate donation form using new validation system
function validateDonationForm(formData) {
  const validation = Validator.validateForm(formData, donationValidationRules);

  if (!validation.isValid) {
    const firstError = Object.values(validation.errors)[0];
    return [firstError];
  }

  return [];
}

// Process donation
async function processDonation(event) {
  event.preventDefault();

  const form = event.target.closest(".donation-form");
  const submitButton = form.querySelector("button");

  // Collect form data
  const formData = {
    amount: parseFloat(form.querySelector('input[type="number"]').value),
    firstName: form.querySelectorAll('input[type="text"]')[0].value,
    lastName: form.querySelectorAll('input[type="text"]')[1].value,
    email: form.querySelector('input[type="email"]').value,
    phone: form.querySelectorAll('input[type="text"]')[2].value,
    address: form.querySelectorAll('input[type="text"]')[3].value,
    country: form.querySelectorAll('input[type="text"]')[4].value,
    comment: form.querySelector("textarea").value,
    cardHolderName: form.querySelectorAll('input[type="text"]')[5].value,
    cardNumber: form.querySelectorAll('input[type="text"]')[6].value,
    expiryDate: form.querySelectorAll('input[type="text"]')[7].value,
    cvv: form.querySelectorAll('input[type="text"]')[8].value,
  };

  // Validate form
  const errors = validateDonationForm(formData);
  if (errors.length > 0) {
    showMessage(errors[0], "error");
    return;
  }

  showLoading(submitButton);

  // Prepare donation data (excluding sensitive payment info)
  const donationData = {
    amount: formData.amount,
    donorName: `${formData.firstName} ${formData.lastName}`,
    email: formData.email,
    phone: formData.phone,
    address: formData.address,
    country: formData.country,
    comment: formData.comment,
    paymentMethod: "Card",
    status: "completed", // In real app, this would be pending until payment is processed
  };

  try {
    // In a real application, you would process the payment here
    // For demo purposes, we'll simulate a successful payment
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Save donation to Firebase
    const result = await addDonation(donationData);

    if (result.success) {
      showMessage(
        "Thank you for your donation! Your contribution makes a difference."
      );

      // Log successful donation
      logger.logUserAction("donation_completed", {
        amount: donationData.amount,
        donationId: result.id,
      });

      // Reset form
      form.reset();

      // Update recent donations display
      updateRecentDonations();
    } else {
      throw new Error(result.error);
    }
  } catch (error) {
    showMessage(
      "There was an error processing your donation. Please try again.",
      "error"
    );
    logger.logError(error, {
      context: "donation_processing",
      formData: donationData,
    });
  } finally {
    hideLoading(submitButton, "Donate now");
  }
}

// Update recent donations display
async function updateRecentDonations() {
  try {
    const { getRecentDonations } = await import("./firebase-config.js");
    const result = await getRecentDonations(4);

    if (result.success) {
      const donationsList = document.querySelector(".card ul");
      if (donationsList) {
        donationsList.innerHTML = "";

        result.donations.forEach((donation) => {
          const li = document.createElement("li");
          li.innerHTML = `
            <img src="../assets/donor1.png" alt="Donor" loading="lazy" />
            <strong>${
              donation.donorName
            }</strong>: Rs.${donation.amount.toLocaleString()}
          `;
          donationsList.appendChild(li);
        });
      }
    }
  } catch (error) {
    console.error("Error updating recent donations:", error);
  }
}

// Format card number input
function formatCardNumber(input) {
  let value = input.value.replace(/\s/g, "").replace(/[^0-9]/gi, "");
  let formattedValue = value.match(/.{1,4}/g)?.join(" ") || value;
  input.value = formattedValue;
}

// Format expiry date input
function formatExpiryDate(input) {
  let value = input.value.replace(/\D/g, "");
  if (value.length >= 2) {
    value = value.substring(0, 2) + "/" + value.substring(2, 4);
  }
  input.value = value;
}

// Initialize donation page
document.addEventListener("DOMContentLoaded", () => {
  // Add event listener to donation form
  const donationForm = document.querySelector(".donation-form");
  if (donationForm) {
    const submitButton = donationForm.querySelector("button");
    submitButton.addEventListener("click", processDonation);

    // Set up real-time validation
    Validator.setupFieldValidation(donationForm, donationValidationRules);

    // Add input formatting
    const cardNumberInput =
      donationForm.querySelectorAll('input[type="text"]')[6];
    const expiryInput = donationForm.querySelectorAll('input[type="text"]')[7];
    const cvvInput = donationForm.querySelectorAll('input[type="text"]')[8];

    if (cardNumberInput) {
      cardNumberInput.addEventListener("input", () =>
        formatCardNumber(cardNumberInput)
      );
      cardNumberInput.maxLength = 19; // 16 digits + 3 spaces
    }

    if (expiryInput) {
      expiryInput.addEventListener("input", () =>
        formatExpiryDate(expiryInput)
      );
      expiryInput.maxLength = 5; // MM/YY
    }

    if (cvvInput) {
      cvvInput.addEventListener("input", (e) => {
        e.target.value = e.target.value.replace(/\D/g, "");
      });
      cvvInput.maxLength = 4;
    }
  }

  // Load recent donations
  updateRecentDonations();

  // Check auth state
  onAuthChange((user) => {
    // Update UI based on auth state if needed
  });
});
