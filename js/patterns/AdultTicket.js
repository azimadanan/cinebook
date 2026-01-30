class AdultTicket extends Ticket {
  constructor(movieTitle, seat, showtime) {
    super(movieTitle, seat, showtime);
    this.ageGroup = "Adult";
    this.ageRange = "13-59 years";
  }

  getType() {
    return "Adult";
  }

  getPrice() {
    return 19.0;
  }

  getDiscount() {
    return 0;
  }

  getDetails() {
    return {
      ...super.getDetails(),
      ageGroup: this.ageGroup,
      ageRange: this.ageRange,
    };
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = AdultTicket;
}
