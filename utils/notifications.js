// Notification system for user feedback
export class NotificationManager {
  constructor() {
    this.container = null;
    this.init();
  }

  init() {
    // Create notification container
    this.container = document.createElement("div");
    this.container.id = "notification-container";
    this.container.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 10000;
      max-width: 400px;
      pointer-events: none;
    `;
    document.body.appendChild(this.container);
  }

  show(message, type = "info", duration = 5000) {
    const notification = document.createElement("div");
    notification.className = `notification notification-${type}`;

    const colors = {
      success: {
        bg: "#d4edda",
        border: "#c3e6cb",
        text: "#155724",
        icon: "fas fa-check-circle",
      },
      error: {
        bg: "#f8d7da",
        border: "#f5c6cb",
        text: "#721c24",
        icon: "fas fa-exclamation-circle",
      },
      warning: {
        bg: "#fff3cd",
        border: "#ffeaa7",
        text: "#856404",
        icon: "fas fa-exclamation-triangle",
      },
      info: {
        bg: "#d1ecf1",
        border: "#bee5eb",
        text: "#0c5460",
        icon: "fas fa-info-circle",
      },
    };

    const color = colors[type] || colors.info;

    notification.style.cssText = `
      background-color: ${color.bg};
      border: 1px solid ${color.border};
      color: ${color.text};
      padding: 15px 20px;
      border-radius: 8px;
      margin-bottom: 10px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      display: flex;
      align-items: center;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 14px;
      line-height: 1.4;
      pointer-events: auto;
      transform: translateX(100%);
      transition: transform 0.3s ease-in-out, opacity 0.3s ease-in-out;
      opacity: 0;
      max-width: 100%;
      word-wrap: break-word;
    `;

    notification.innerHTML = `
      <i class="${color.icon}" style="margin-right: 10px; font-size: 16px; flex-shrink: 0;"></i>
      <span style="flex: 1;">${message}</span>
      <button onclick="this.parentElement.remove()" style="
        background: none;
        border: none;
        color: ${color.text};
        font-size: 18px;
        cursor: pointer;
        margin-left: 10px;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0.7;
        flex-shrink: 0;
      " title="Close">&times;</button>
    `;

    this.container.appendChild(notification);

    // Animate in
    setTimeout(() => {
      notification.style.transform = "translateX(0)";
      notification.style.opacity = "1";
    }, 10);

    // Auto remove
    if (duration > 0) {
      setTimeout(() => {
        this.remove(notification);
      }, duration);
    }

    return notification;
  }

  remove(notification) {
    if (notification && notification.parentElement) {
      notification.style.transform = "translateX(100%)";
      notification.style.opacity = "0";
      setTimeout(() => {
        if (notification.parentElement) {
          notification.remove();
        }
      }, 300);
    }
  }

  success(message, duration = 5000) {
    return this.show(message, "success", duration);
  }

  error(message, duration = 8000) {
    return this.show(message, "error", duration);
  }

  warning(message, duration = 6000) {
    return this.show(message, "warning", duration);
  }

  info(message, duration = 5000) {
    return this.show(message, "info", duration);
  }

  // Show loading notification
  loading(message = "Loading...") {
    const notification = this.show(
      `
      <i class="fas fa-spinner fa-spin" style="margin-right: 10px;"></i>
      ${message}
    `,
      "info",
      0
    );

    notification.classList.add("loading-notification");
    return notification;
  }

  // Clear all notifications
  clear() {
    const notifications = this.container.querySelectorAll(".notification");
    notifications.forEach((notification) => this.remove(notification));
  }

  // Clear loading notifications
  clearLoading() {
    const loadingNotifications = this.container.querySelectorAll(
      ".loading-notification"
    );
    loadingNotifications.forEach((notification) => this.remove(notification));
  }
}

// Create global notification manager
export const notify = new NotificationManager();

// Convenience functions
window.showNotification = (message, type, duration) =>
  notify.show(message, type, duration);
window.showSuccess = (message, duration) => notify.success(message, duration);
window.showError = (message, duration) => notify.error(message, duration);
window.showWarning = (message, duration) => notify.warning(message, duration);
window.showInfo = (message, duration) => notify.info(message, duration);
