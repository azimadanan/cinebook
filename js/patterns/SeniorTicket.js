class SeniorTicket extends Ticket {
  constructor(movieTitle, seat, showtime) {
    super(movieTitle, seat, showtime);
    this.ageGroup = "Senior";
    this.ageRange = "60 years and above";
    this.requiresID = true;
  }

  getType() {
    return "Senior";
  }

  getPrice() {
    return 15.0;
  }

  getDiscount() {
    return 0;
  }

  getDetails() {
    return {
      ...super.getDetails(),
      ageGroup: this.ageGroup,
      ageRange: this.ageRange,
      requiresID: this.requiresID,
      note: "ID verification may be required",
    };
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = SeniorTicket;
}
