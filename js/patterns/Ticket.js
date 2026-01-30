class Ticket {
  constructor(movieTitle, seat, showtime) {
    if (this.constructor === Ticket) {
      throw new Error(
        "Ticket is an abstract class and cannot be instantiated directly",
      );
    }

    this.movieTitle = movieTitle;
    this.seat = seat;
    this.showtime = showtime;
    this.bookingId =
      "TKT" + Date.now() + Math.random().toString(36).substr(2, 5);
    this.createdAt = new Date().toISOString();
  }

  getType() {
    throw new Error("getType() must be implemented by subclass");
  }

  getPrice() {
    throw new Error("getPrice() must be implemented by subclass");
  }

  getDiscount() {
    return 0;
  }

  getFinalPrice() {
    const discount = this.getDiscount();
    return this.getPrice() * (1 - discount / 100);
  }

  getDetails() {
    return {
      bookingId: this.bookingId,
      type: this.getType(),
      movie: this.movieTitle,
      seat: this.seat,
      showtime: this.showtime,
      originalPrice: this.getPrice(),
      discount: this.getDiscount(),
      finalPrice: this.getFinalPrice(),
      createdAt: this.createdAt,
    };
  }

  formatPrice(price) {
    return `RM ${price.toFixed(2)}`;
  }

  getFormattedPrice() {
    return this.formatPrice(this.getFinalPrice());
  }

  toJSON() {
    return JSON.stringify(this.getDetails());
  }

  getSummary() {
    return `${this.getType()} Ticket - ${this.seat} - ${this.getFormattedPrice()}`;
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = Ticket;
}
