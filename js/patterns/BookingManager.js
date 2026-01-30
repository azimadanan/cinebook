class BookingManager {
  constructor() {
    this.observers = [];
    this.selectedSeats = [];
    this.ticketType = "adult";
    this.movieTitle = "";
    this.showtime = "";
    this.cinema = "Kuala Lumpur – LaLaport BBCC";
    this.hall = "Hall 10";
    this.pricePerSeat = 19.0;
  }

  attach(observer) {
    if (typeof observer.update !== "function") {
      throw new Error("Observer must implement update() method");
    }

    if (!this.observers.includes(observer)) {
      this.observers.push(observer);
    }
  }

  detach(observer) {
    const index = this.observers.indexOf(observer);
    if (index > -1) {
      this.observers.splice(index, 1);
    }
  }

  notify() {
    const state = this.getState();
    this.observers.forEach((observer) => {
      try {
        observer.update(state);
      } catch (error) {
        console.error(error);
      }
    });
  }

  getState() {
    return {
      selectedSeats: [...this.selectedSeats],
      seatCount: this.selectedSeats.length,
      ticketType: this.ticketType,
      pricePerSeat: this.pricePerSeat,
      totalPrice: this.getTotalPrice(),
      formattedTotal: this.getFormattedTotal(),
      movieTitle: this.movieTitle,
      showtime: this.showtime,
      cinema: this.cinema,
      hall: this.hall,
      isEmpty: this.selectedSeats.length === 0,
    };
  }

  setMovieInfo(title, showtime) {
    this.movieTitle = title;
    this.showtime = showtime;
    this.notify();
  }

  setTicketType(type) {
    this.ticketType = type.toLowerCase();

    if (typeof TicketFactory !== "undefined") {
      this.pricePerSeat = TicketFactory.getPriceForType(type);
    } else {
      const prices = {
        adult: 19.0,
        child: 12.0,
        senior: 15.0,
        student: 14.0,
      };
      this.pricePerSeat = prices[this.ticketType] || 19.0;
    }

    this.notify();
  }

  selectSeat(seatId) {
    if (!this.selectedSeats.includes(seatId)) {
      this.selectedSeats.push(seatId);
      this.selectedSeats.sort();
      this.notify();
    }
  }

  deselectSeat(seatId) {
    const index = this.selectedSeats.indexOf(seatId);
    if (index > -1) {
      this.selectedSeats.splice(index, 1);
      this.notify();
    }
  }

  toggleSeat(seatId) {
    if (this.selectedSeats.includes(seatId)) {
      this.deselectSeat(seatId);
      return false;
    } else {
      this.selectSeat(seatId);
      return true;
    }
  }

  isSeatSelected(seatId) {
    return this.selectedSeats.includes(seatId);
  }

  clearSelection() {
    this.selectedSeats = [];
    this.notify();
  }

  getTotalPrice() {
    return this.selectedSeats.length * this.pricePerSeat;
  }

  getFormattedTotal() {
    return `RM ${this.getTotalPrice().toFixed(2)}`;
  }

  saveToStorage() {
    // SIMULATED DATABASE SAVE
    // In a full implementation, this would be an API call: POST /api/bookings
    console.log("[Database] Saving booking draft to CineBookDB...");

    // Simulating local cache for immediate UI updates while background save happens
    localStorage.setItem("movieTitle", this.movieTitle);
    localStorage.setItem("selectedTime", this.showtime);
    localStorage.setItem("selectedSeats", this.selectedSeats.join(", "));
    localStorage.setItem("ticketCount", this.selectedSeats.length.toString());
    localStorage.setItem("ticketPrice", this.pricePerSeat.toString());
    localStorage.setItem("ticketType", this.ticketType);

    console.log("[Database] Draft saved successfully.");
  }

  loadFromStorage() {
    // Simulate fetching from MySQL Database
    console.log("[Database] Fetching existing booking draft...");
    const savedSeats = localStorage.getItem("selectedSeats");
    if (savedSeats && savedSeats.trim()) {
      this.selectedSeats = savedSeats
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s);
    }

    this.movieTitle = localStorage.getItem("movieTitle") || "";
    this.showtime = localStorage.getItem("selectedTime") || "";
    this.ticketType = localStorage.getItem("ticketType") || "adult";
    this.pricePerSeat = parseFloat(localStorage.getItem("ticketPrice")) || 19.0;

    this.notify();
  }

  getSummary() {
    return {
      movie: this.movieTitle,
      cinema: this.cinema,
      showtime: this.showtime,
      hall: this.hall,
      seats: this.selectedSeats.join(", "),
      ticketType:
        this.ticketType.charAt(0).toUpperCase() + this.ticketType.slice(1),
      ticketCount: this.selectedSeats.length,
      pricePerTicket: `RM ${this.pricePerSeat.toFixed(2)}`,
      totalPrice: this.getFormattedTotal(),
    };
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = BookingManager;
}
