class StudentTicket extends Ticket {
  constructor(movieTitle, seat, showtime) {
    super(movieTitle, seat, showtime);
    this.ageGroup = "Student";
    this.ageRange = "With valid student ID";
    this.requiresStudentID = true;
  }

  getType() {
    return "Student";
  }

  getPrice() {
    return 14.0;
  }

  getDiscount() {
    return 0;
  }

  getDetails() {
    return {
      ...super.getDetails(),
      ageGroup: this.ageGroup,
      ageRange: this.ageRange,
      requiresStudentID: this.requiresStudentID,
      note: "Valid student ID required at entry",
    };
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = StudentTicket;
}
