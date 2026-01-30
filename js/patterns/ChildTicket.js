class ChildTicket extends Ticket {
  constructor(movieTitle, seat, showtime) {
    super(movieTitle, seat, showtime);
    this.ageGroup = "Child";
    this.ageRange = "3-12 years";
    this.requiresAccompaniment = true;
  }

  getType() {
    return "Child";
  }

  getPrice() {
    return 12.0;
  }

  getDiscount() {
    return 0;
  }

  getDetails() {
    return {
      ...super.getDetails(),
      ageGroup: this.ageGroup,
      ageRange: this.ageRange,
      requiresAccompaniment: this.requiresAccompaniment,
      note: "Must be accompanied by an adult",
    };
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = ChildTicket;
}
