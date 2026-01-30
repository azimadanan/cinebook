class TicketFactory {
  static ticketTypes = {
    adult: {
      class: "AdultTicket",
      price: 19.0,
      description: "Standard adult ticket (13-59 years)",
    },
    child: {
      class: "ChildTicket",
      price: 12.0,
      description: "Child ticket (3-12 years)",
    },
    senior: {
      class: "SeniorTicket",
      price: 15.0,
      description: "Senior citizen ticket (60+ years)",
    },
    student: {
      class: "StudentTicket",
      price: 14.0,
      description: "Student ticket (valid ID required)",
    },
  };

  static createTicket(type, movieTitle, seat, showtime) {
    const normalizedType = type.toLowerCase().trim();

    switch (normalizedType) {
      case "adult":
        return new AdultTicket(movieTitle, seat, showtime);

      case "child":
        return new ChildTicket(movieTitle, seat, showtime);

      case "senior":
        return new SeniorTicket(movieTitle, seat, showtime);

      case "student":
        return new StudentTicket(movieTitle, seat, showtime);

      default:
        throw new Error(
          `Unknown ticket type: ${type}. Available types: ${this.getAvailableTypes().join(", ")}`,
        );
    }
  }

  static createMultipleTickets(type, movieTitle, seats, showtime) {
    return seats.map((seat) =>
      this.createTicket(type, movieTitle, seat, showtime),
    );
  }

  static getAvailableTypes() {
    return Object.keys(this.ticketTypes).map(
      (type) => type.charAt(0).toUpperCase() + type.slice(1),
    );
  }

  static getPriceForType(type) {
    const normalizedType = type.toLowerCase().trim();
    const config = this.ticketTypes[normalizedType];

    if (!config) {
      console.warn(`Unknown ticket type: ${type}. Returning adult price.`);
      return this.ticketTypes["adult"].price;
    }

    return config.price;
  }

  static getDescriptionForType(type) {
    const normalizedType = type.toLowerCase().trim();
    const config = this.ticketTypes[normalizedType];

    return config ? config.description : "Unknown ticket type";
  }

  static getAllTicketInfo() {
    const info = {};

    for (const [type, config] of Object.entries(this.ticketTypes)) {
      info[type] = {
        name: type.charAt(0).toUpperCase() + type.slice(1),
        price: config.price,
        formattedPrice: `RM ${config.price.toFixed(2)}`,
        description: config.description,
      };
    }

    return info;
  }

  static calculateTotal(type, quantity) {
    return this.getPriceForType(type) * quantity;
  }

  static getFormattedTotal(type, quantity) {
    const total = this.calculateTotal(type, quantity);
    return `RM ${total.toFixed(2)}`;
  }

  static isValidType(type) {
    return type.toLowerCase().trim() in this.ticketTypes;
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = TicketFactory;
}
