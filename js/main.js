/**
 * ==============================================================
 * CINEBOOK - MAIN APPLICATION ENTRY POINT
 * ==============================================================
 *
 * This file serves as the main entry point for the CineBook
 * Movie Booking System application.
 *
 * Design Patterns Implemented:
 * 1. Factory Method Pattern - For creating different ticket types
 * 2. Observer Pattern - For automatic UI updates
 *
 * ==============================================================
 */

// Application configuration
const CineBookApp = {
  name: "CineBook",
  version: "2.0",
  description: "Movie Booking System with Design Patterns",

  // Design patterns info
  patterns: {
    factoryMethod: {
      name: "Factory Method",
      category: "Creational",
      classes: [
        "TicketFactory",
        "Ticket",
        "AdultTicket",
        "ChildTicket",
        "SeniorTicket",
        "StudentTicket",
      ],
    },
    observer: {
      name: "Observer",
      category: "Behavioral",
      classes: [
        "BookingManager",
        "Observer",
        "PriceDisplayObserver",
        "SeatDisplayObserver",
        "TicketCounterObserver",
        "ConfirmButtonObserver",
      ],
    },
  },

  // Initialize the application
  init: function () {
    console.log(
      "==============================================================",
    );
    console.log(`${this.name} v${this.version}`);
    console.log(this.description);
    console.log(
      "==============================================================",
    );
    console.log("Design Patterns:");
    console.log(
      `  1. ${this.patterns.factoryMethod.name} (${this.patterns.factoryMethod.category})`,
    );
    console.log(
      `  2. ${this.patterns.observer.name} (${this.patterns.observer.category})`,
    );
    console.log(
      "==============================================================",
    );
  },

  // Get current page name
  getCurrentPage: function () {
    const path = window.location.pathname;
    const page = path.split("/").pop();
    return page || "index.html";
  },

  // Navigation helper
  navigateTo: function (page) {
    window.location.href = page;
  },

  // Local storage helpers
  storage: {
    set: function (key, value) {
      localStorage.setItem(key, JSON.stringify(value));
    },
    get: function (key) {
      const item = localStorage.getItem(key);
      try {
        return JSON.parse(item);
      } catch (e) {
        return item;
      }
    },
    remove: function (key) {
      localStorage.removeItem(key);
    },
    clear: function () {
      localStorage.clear();
    },
  },

  // Format currency
  formatCurrency: function (amount) {
    return `RM ${parseFloat(amount).toFixed(2)}`;
  },

  // Generate unique ID
  generateId: function (prefix = "ID") {
    return prefix + Date.now() + Math.random().toString(36).substr(2, 5);
  },
};

// Initialize on page load
document.addEventListener("DOMContentLoaded", function () {
  CineBookApp.init();
});

// Export for use in other modules
if (typeof module !== "undefined" && module.exports) {
  module.exports = CineBookApp;
}
