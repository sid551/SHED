// Data validation utilities
export class Validator {
  static email(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return {
      isValid: emailRegex.test(email),
      message: emailRegex.test(email)
        ? ""
        : "Please enter a valid email address",
    };
  }

  static password(password) {
    const minLength = 6;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);

    if (password.length < minLength) {
      return {
        isValid: false,
        message: `Password must be at least ${minLength} characters long`,
      };
    }

    if (!hasUpperCase || !hasLowerCase || !hasNumbers) {
      return {
        isValid: false,
        message: "Password must contain uppercase, lowercase, and numbers",
      };
    }

    return { isValid: true, message: "" };
  }

  static phone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    const cleanPhone = phone.replace(/[\s\-\(\)]/g, "");

    return {
      isValid: phoneRegex.test(cleanPhone) && cleanPhone.length >= 10,
      message:
        phoneRegex.test(cleanPhone) && cleanPhone.length >= 10
          ? ""
          : "Please enter a valid phone number",
    };
  }

  static name(name) {
    const nameRegex = /^[a-zA-Z\s]{2,50}$/;
    return {
      isValid: nameRegex.test(name.trim()),
      message: nameRegex.test(name.trim())
        ? ""
        : "Name must be 2-50 characters and contain only letters",
    };
  }

  static amount(amount) {
    const numAmount = parseFloat(amount);
    return {
      isValid: !isNaN(numAmount) && numAmount > 0 && numAmount <= 1000000,
      message:
        !isNaN(numAmount) && numAmount > 0 && numAmount <= 1000000
          ? ""
          : "Please enter a valid amount between ₹1 and ₹10,00,000",
    };
  }

  static cardNumber(cardNumber) {
    const cleanCard = cardNumber.replace(/\s/g, "");
    const cardRegex = /^\d{13,19}$/;

    // Luhn algorithm for card validation
    const luhnCheck = (num) => {
      let sum = 0;
      let isEven = false;

      for (let i = num.length - 1; i >= 0; i--) {
        let digit = parseInt(num.charAt(i), 10);

        if (isEven) {
          digit *= 2;
          if (digit > 9) {
            digit -= 9;
          }
        }

        sum += digit;
        isEven = !isEven;
      }

      return sum % 10 === 0;
    };

    const isValid = cardRegex.test(cleanCard) && luhnCheck(cleanCard);

    return {
      isValid,
      message: isValid ? "" : "Please enter a valid card number",
    };
  }

  static expiryDate(expiry) {
    const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;

    if (!expiryRegex.test(expiry)) {
      return {
        isValid: false,
        message: "Please enter expiry date in MM/YY format",
      };
    }

    const [month, year] = expiry.split("/");
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear() % 100;
    const currentMonth = currentDate.getMonth() + 1;

    const expYear = parseInt(year, 10);
    const expMonth = parseInt(month, 10);

    if (
      expYear < currentYear ||
      (expYear === currentYear && expMonth < currentMonth)
    ) {
      return {
        isValid: false,
        message: "Card has expired",
      };
    }

    return { isValid: true, message: "" };
  }

  static cvv(cvv) {
    const cvvRegex = /^\d{3,4}$/;
    return {
      isValid: cvvRegex.test(cvv),
      message: cvvRegex.test(cvv)
        ? ""
        : "Please enter a valid CVV (3-4 digits)",
    };
  }

  static required(value, fieldName = "This field") {
    const isValid = value && value.toString().trim().length > 0;
    return {
      isValid,
      message: isValid ? "" : `${fieldName} is required`,
    };
  }

  static minLength(value, minLength, fieldName = "This field") {
    const isValid = value && value.toString().trim().length >= minLength;
    return {
      isValid,
      message: isValid
        ? ""
        : `${fieldName} must be at least ${minLength} characters`,
    };
  }

  static maxLength(value, maxLength, fieldName = "This field") {
    const isValid = !value || value.toString().trim().length <= maxLength;
    return {
      isValid,
      message: isValid
        ? ""
        : `${fieldName} must be no more than ${maxLength} characters`,
    };
  }

  // Validate entire form
  static validateForm(formData, rules) {
    const errors = {};
    let isValid = true;

    for (const [field, value] of Object.entries(formData)) {
      if (rules[field]) {
        for (const rule of rules[field]) {
          const result = rule(value);
          if (!result.isValid) {
            errors[field] = result.message;
            isValid = false;
            break; // Stop at first error for this field
          }
        }
      }
    }

    return { isValid, errors };
  }

  // Real-time field validation
  static setupFieldValidation(formElement, rules) {
    const fields = formElement.querySelectorAll("input, textarea, select");

    fields.forEach((field) => {
      const fieldName = field.name || field.id;
      if (rules[fieldName]) {
        // Create error display element
        let errorElement = field.parentElement.querySelector(".field-error");
        if (!errorElement) {
          errorElement = document.createElement("div");
          errorElement.className = "field-error";
          errorElement.style.cssText = `
            color: #dc3545;
            font-size: 0.875rem;
            margin-top: 0.25rem;
            display: none;
          `;
          field.parentElement.appendChild(errorElement);
        }

        // Add validation on blur and input
        const validateField = () => {
          const value = field.value;
          let isValid = true;
          let errorMessage = "";

          for (const rule of rules[fieldName]) {
            const result = rule(value);
            if (!result.isValid) {
              isValid = false;
              errorMessage = result.message;
              break;
            }
          }

          // Update field appearance
          if (isValid) {
            field.style.borderColor = "#28a745";
            errorElement.style.display = "none";
          } else {
            field.style.borderColor = "#dc3545";
            errorElement.textContent = errorMessage;
            errorElement.style.display = "block";
          }

          return isValid;
        };

        field.addEventListener("blur", validateField);
        field.addEventListener("input", () => {
          // Clear error on input
          if (field.style.borderColor === "rgb(220, 53, 69)") {
            field.style.borderColor = "";
            const errorElement =
              field.parentElement.querySelector(".field-error");
            if (errorElement) {
              errorElement.style.display = "none";
            }
          }
        });
      }
    });
  }
}

// Export validation rules for common forms
export const donationValidationRules = {
  amount: [
    (value) => Validator.required(value, "Donation amount"),
    (value) => Validator.amount(value),
  ],
  firstName: [
    (value) => Validator.required(value, "First name"),
    (value) => Validator.name(value),
  ],
  lastName: [
    (value) => Validator.required(value, "Last name"),
    (value) => Validator.name(value),
  ],
  email: [
    (value) => Validator.required(value, "Email"),
    (value) => Validator.email(value),
  ],
  phone: [
    (value) => Validator.required(value, "Phone number"),
    (value) => Validator.phone(value),
  ],
  address: [
    (value) => Validator.required(value, "Address"),
    (value) => Validator.minLength(value, 10, "Address"),
  ],
  country: [
    (value) => Validator.required(value, "Country"),
    (value) => Validator.minLength(value, 2, "Country"),
  ],
  cardHolderName: [
    (value) => Validator.required(value, "Card holder name"),
    (value) => Validator.name(value),
  ],
  cardNumber: [
    (value) => Validator.required(value, "Card number"),
    (value) => Validator.cardNumber(value),
  ],
  expiryDate: [
    (value) => Validator.required(value, "Expiry date"),
    (value) => Validator.expiryDate(value),
  ],
  cvv: [
    (value) => Validator.required(value, "CVV"),
    (value) => Validator.cvv(value),
  ],
};

export const contactValidationRules = {
  name: [
    (value) => Validator.required(value, "Name"),
    (value) => Validator.name(value),
  ],
  email: [
    (value) => Validator.required(value, "Email"),
    (value) => Validator.email(value),
  ],
  subject: [
    (value) => Validator.required(value, "Subject"),
    (value) => Validator.minLength(value, 5, "Subject"),
  ],
  message: [
    (value) => Validator.required(value, "Message"),
    (value) => Validator.minLength(value, 10, "Message"),
  ],
};

export const authValidationRules = {
  email: [
    (value) => Validator.required(value, "Email"),
    (value) => Validator.email(value),
  ],
  password: [
    (value) => Validator.required(value, "Password"),
    (value) => Validator.password(value),
  ],
};
