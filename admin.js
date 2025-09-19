import { onAuthChange, logoutUser } from "./firebase-config.js";
import {
  getDocs,
  collection,
  query,
  orderBy,
  limit,
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { db } from "./firebase-config.js";

// Check if user is admin (in a real app, you'd have proper role-based access)
const ADMIN_EMAILS = ["admin@shed.org", "melwindsouza@gmail.com"]; // Add admin emails here

let currentUser = null;

// Show loading state
function showLoading(elementId) {
  const element = document.getElementById(elementId);
  element.innerHTML =
    '<div class="loading"><i class="fas fa-spinner fa-spin"></i> Loading...</div>';
}

// Format date
function formatDate(timestamp) {
  if (!timestamp) return "N/A";
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  return date.toLocaleDateString() + " " + date.toLocaleTimeString();
}

// Format currency
function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(amount);
}

// Load dashboard statistics
async function loadDashboardStats() {
  try {
    // Load donations
    const donationsQuery = query(
      collection(db, "donations"),
      orderBy("timestamp", "desc")
    );
    const donationsSnapshot = await getDocs(donationsQuery);
    const donations = [];
    let totalAmount = 0;

    donationsSnapshot.forEach((doc) => {
      const data = doc.data();
      donations.push({ id: doc.id, ...data });
      totalAmount += data.amount || 0;
    });

    // Load volunteers
    const volunteersQuery = query(
      collection(db, "volunteers"),
      orderBy("timestamp", "desc")
    );
    const volunteersSnapshot = await getDocs(volunteersQuery);
    const volunteers = [];

    volunteersSnapshot.forEach((doc) => {
      volunteers.push({ id: doc.id, ...doc.data() });
    });

    // Load messages
    const messagesQuery = query(
      collection(db, "messages"),
      orderBy("timestamp", "desc")
    );
    const messagesSnapshot = await getDocs(messagesQuery);
    const messages = [];

    messagesSnapshot.forEach((doc) => {
      messages.push({ id: doc.id, ...doc.data() });
    });

    // Update stats
    document.getElementById("totalDonations").textContent = donations.length;
    document.getElementById("totalAmount").textContent =
      formatCurrency(totalAmount);
    document.getElementById("totalVolunteers").textContent = volunteers.length;
    document.getElementById("totalMessages").textContent = messages.length;

    // Load recent activity
    loadRecentActivity(donations, volunteers, messages);
  } catch (error) {
    console.error("Error loading dashboard stats:", error);
    document.getElementById("recentActivity").innerHTML =
      '<div class="alert alert-danger">Error loading data</div>';
  }
}

// Load recent activity
function loadRecentActivity(donations, volunteers, messages) {
  const recentActivity = document.getElementById("recentActivity");

  // Combine and sort all activities
  const activities = [
    ...donations.slice(0, 3).map((d) => ({
      type: "donation",
      text: `New donation of ${formatCurrency(d.amount)} from ${d.donorName}`,
      time: d.timestamp,
      icon: "fas fa-heart text-danger",
    })),
    ...volunteers.slice(0, 3).map((v) => ({
      type: "volunteer",
      text: `New volunteer application from ${v.name}`,
      time: v.timestamp,
      icon: "fas fa-users text-info",
    })),
    ...messages.slice(0, 3).map((m) => ({
      type: "message",
      text: `New message from ${m.name || m.email}`,
      time: m.timestamp,
      icon: "fas fa-envelope text-warning",
    })),
  ]
    .sort((a, b) => {
      const timeA = a.time?.toDate ? a.time.toDate() : new Date(a.time);
      const timeB = b.time?.toDate ? b.time.toDate() : new Date(b.time);
      return timeB - timeA;
    })
    .slice(0, 5);

  if (activities.length === 0) {
    recentActivity.innerHTML = '<p class="text-muted">No recent activity</p>';
    return;
  }

  const activityHtml = activities
    .map(
      (activity) => `
        <div class="d-flex align-items-center mb-3 p-3 border-start border-3 border-primary bg-light rounded">
            <i class="${activity.icon} me-3"></i>
            <div class="flex-grow-1">
                <p class="mb-1">${activity.text}</p>
                <small class="text-muted">${formatDate(activity.time)}</small>
            </div>
        </div>
    `
    )
    .join("");

  recentActivity.innerHTML = activityHtml;
}

// Load donations table
async function loadDonations() {
  showLoading("donationsTable");

  try {
    const donationsQuery = query(
      collection(db, "donations"),
      orderBy("timestamp", "desc")
    );
    const snapshot = await getDocs(donationsQuery);

    if (snapshot.empty) {
      document.getElementById("donationsTable").innerHTML =
        '<p class="text-muted">No donations found</p>';
      return;
    }

    let tableHtml = `
            <div class="table-responsive">
                <table class="table table-striped">
                    <thead>
                        <tr>
                            <th>Donor Name</th>
                            <th>Amount</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Date</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
        `;

    snapshot.forEach((doc) => {
      const data = doc.data();
      tableHtml += `
                <tr>
                    <td>${data.donorName || "Anonymous"}</td>
                    <td><strong>${formatCurrency(
                      data.amount || 0
                    )}</strong></td>
                    <td>${data.email || "N/A"}</td>
                    <td>${data.phone || "N/A"}</td>
                    <td>${formatDate(data.timestamp)}</td>
                    <td><span class="status-badge status-${
                      data.status || "pending"
                    }">${data.status || "pending"}</span></td>
                </tr>
            `;
    });

    tableHtml += "</tbody></table></div>";
    document.getElementById("donationsTable").innerHTML = tableHtml;
  } catch (error) {
    console.error("Error loading donations:", error);
    document.getElementById("donationsTable").innerHTML =
      '<div class="alert alert-danger">Error loading donations</div>';
  }
}

// Load volunteers table
async function loadVolunteers() {
  showLoading("volunteersTable");

  try {
    const volunteersQuery = query(
      collection(db, "volunteers"),
      orderBy("timestamp", "desc")
    );
    const snapshot = await getDocs(volunteersQuery);

    if (snapshot.empty) {
      document.getElementById("volunteersTable").innerHTML =
        '<p class="text-muted">No volunteers found</p>';
      return;
    }

    let tableHtml = `
            <div class="table-responsive">
                <table class="table table-striped">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Interest</th>
                            <th>Date</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
        `;

    snapshot.forEach((doc) => {
      const data = doc.data();
      tableHtml += `
                <tr>
                    <td>${data.name || "N/A"}</td>
                    <td>${data.email || "N/A"}</td>
                    <td>${data.phone || "N/A"}</td>
                    <td>${data.interest || "N/A"}</td>
                    <td>${formatDate(data.timestamp)}</td>
                    <td><span class="status-badge status-${
                      data.status || "pending"
                    }">${data.status || "pending"}</span></td>
                </tr>
            `;
    });

    tableHtml += "</tbody></table></div>";
    document.getElementById("volunteersTable").innerHTML = tableHtml;
  } catch (error) {
    console.error("Error loading volunteers:", error);
    document.getElementById("volunteersTable").innerHTML =
      '<div class="alert alert-danger">Error loading volunteers</div>';
  }
}

// Load messages table
async function loadMessages() {
  showLoading("messagesTable");

  try {
    const messagesQuery = query(
      collection(db, "messages"),
      orderBy("timestamp", "desc")
    );
    const snapshot = await getDocs(messagesQuery);

    if (snapshot.empty) {
      document.getElementById("messagesTable").innerHTML =
        '<p class="text-muted">No messages found</p>';
      return;
    }

    let tableHtml = `
            <div class="table-responsive">
                <table class="table table-striped">
                    <thead>
                        <tr>
                            <th>Name/Email</th>
                            <th>Subject</th>
                            <th>Message</th>
                            <th>Type</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
        `;

    snapshot.forEach((doc) => {
      const data = doc.data();
      const isNewsletter = data.type === "newsletter_subscription";
      tableHtml += `
                <tr>
                    <td>${data.name || data.email || "N/A"}</td>
                    <td>${
                      isNewsletter
                        ? "Newsletter Subscription"
                        : data.subject || "N/A"
                    }</td>
                    <td>${
                      data.message
                        ? data.message.length > 50
                          ? data.message.substring(0, 50) + "..."
                          : data.message
                        : "N/A"
                    }</td>
                    <td><span class="badge ${
                      isNewsletter ? "bg-info" : "bg-primary"
                    }">${isNewsletter ? "Newsletter" : "Contact"}</span></td>
                    <td>${formatDate(data.timestamp)}</td>
                </tr>
            `;
    });

    tableHtml += "</tbody></table></div>";
    document.getElementById("messagesTable").innerHTML = tableHtml;
  } catch (error) {
    console.error("Error loading messages:", error);
    document.getElementById("messagesTable").innerHTML =
      '<div class="alert alert-danger">Error loading messages</div>';
  }
}

// Tab switching
function switchTab(tabName) {
  // Hide all tabs
  document.querySelectorAll(".tab-content").forEach((tab) => {
    tab.classList.remove("active");
  });

  // Remove active class from all nav links
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.remove("active");
  });

  // Show selected tab
  document.getElementById(tabName).classList.add("active");

  // Add active class to clicked nav link
  document.querySelector(`[data-tab="${tabName}"]`).classList.add("active");

  // Load data for the selected tab
  switch (tabName) {
    case "overview":
      loadDashboardStats();
      break;
    case "donations":
      loadDonations();
      break;
    case "volunteers":
      loadVolunteers();
      break;
    case "messages":
      loadMessages();
      break;
  }
}

// Refresh functions
window.refreshDonations = () => loadDonations();
window.refreshVolunteers = () => loadVolunteers();
window.refreshMessages = () => loadMessages();

// Logout function
window.logout = async () => {
  const result = await logoutUser();
  if (result.success) {
    window.location.href = "../index.html";
  }
};

// Initialize admin panel
document.addEventListener("DOMContentLoaded", () => {
  // Check authentication
  onAuthChange((user) => {
    if (!user) {
      // Redirect to login if not authenticated
      window.location.href = "login.html";
      return;
    }

    // Check if user is admin
    if (!ADMIN_EMAILS.includes(user.email)) {
      alert("Access denied. Admin privileges required.");
      window.location.href = "../index.html";
      return;
    }

    currentUser = user;

    // Load initial data
    loadDashboardStats();
  });

  // Add tab click listeners
  document.querySelectorAll("[data-tab]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const tabName = e.target.getAttribute("data-tab");
      switchTab(tabName);
    });
  });
});
