// Booking States Enumeration
const BookingStates = {
  IDLE: "IDLE",
  SELECTING_SEATS: "SELECTING_SEATS",
  SEATS_SELECTED: "SEATS_SELECTED",
  AWAITING_PAYMENT: "AWAITING_PAYMENT",
  PROCESSING_PAYMENT: "PROCESSING_PAYMENT",
  CONFIRMED: "CONFIRMED",
  CANCELLED: "CANCELLED",
  EXPIRED: "EXPIRED",
};

// State Transition Table
const StateTransitions = {
  [BookingStates.IDLE]: {
    selectSeat: BookingStates.SELECTING_SEATS,
    cancel: BookingStates.IDLE,
  },
  [BookingStates.SELECTING_SEATS]: {
    selectSeat: BookingStates.SELECTING_SEATS,
    deselectSeat: BookingStates.SELECTING_SEATS,
    confirmSelection: BookingStates.SEATS_SELECTED,
    clearSelection: BookingStates.IDLE,
    cancel: BookingStates.CANCELLED,
  },
  [BookingStates.SEATS_SELECTED]: {
    confirmBooking: BookingStates.AWAITING_PAYMENT,
    modifySelection: BookingStates.SELECTING_SEATS,
    cancel: BookingStates.CANCELLED,
  },
  [BookingStates.AWAITING_PAYMENT]: {
    processPayment: BookingStates.PROCESSING_PAYMENT,
    timeout: BookingStates.EXPIRED,
    cancel: BookingStates.CANCELLED,
  },
  [BookingStates.PROCESSING_PAYMENT]: {
    paymentSuccess: BookingStates.CONFIRMED,
    paymentFailure: BookingStates.AWAITING_PAYMENT,
    timeout: BookingStates.EXPIRED,
  },
  [BookingStates.CONFIRMED]: {
    // Terminal state - no transitions
  },
  [BookingStates.CANCELLED]: {
    reset: BookingStates.IDLE,
  },
  [BookingStates.EXPIRED]: {
    reset: BookingStates.IDLE,
  },
};

/**
 * BookingState Class
 * Implements State-Based Construction Design
 */
class BookingState {
  constructor() {
    this.currentState = BookingStates.IDLE;
    this.stateHistory = [];
    this.bookingData = {
      bookingId: null,
      movieTitle: "",
      cinema: "",
      showtime: "",
      hall: "",
      selectedSeats: [],
      ticketType: "adult",
      pricePerSeat: 0,
      totalPrice: 0,
      paymentMethod: null,
      transactionId: null,
      createdAt: null,
      confirmedAt: null,
      expiresAt: null,
    };
    this.timer = null;
    this.timeRemaining = 0;
    this.listeners = [];

    this.logStateChange("Initial State", BookingStates.IDLE);
  }

  /**
   * Get current state
   */
  getState() {
    return this.currentState;
  }

  /**
   * Check if a transition is valid
   */
  canTransition(action) {
    const transitions = StateTransitions[this.currentState];
    return transitions && action in transitions;
  }

  /**
   * Execute state transition
   */
  transition(action) {
    if (!this.canTransition(action)) {
      console.warn(
        `[BookingState] Invalid transition: ${action} from state ${this.currentState}`,
      );
      return false;
    }

    const previousState = this.currentState;
    const newState = StateTransitions[this.currentState][action];

    this.stateHistory.push({
      from: previousState,
      to: newState,
      action: action,
      timestamp: new Date().toISOString(),
    });

    this.currentState = newState;
    this.logStateChange(action, newState, previousState);
    this.notifyListeners();

    return true;
  }

  /**
   * Log state changes
   */
  logStateChange(action, newState, previousState = null) {
    const message = previousState
      ? `[BookingState] ${action}: ${previousState} → ${newState}`
      : `[BookingState] ${action}: ${newState}`;
    console.log(message);
  }

  /**
   * Add state change listener
   */
  addListener(callback) {
    this.listeners.push(callback);
  }

  /**
   * Notify all listeners
   */
  notifyListeners() {
    this.listeners.forEach((callback) => {
      callback(this.currentState, this.bookingData);
    });
  }

  // ================================================================
  // STATE ACTIONS - Each method validates and executes state changes
  // ================================================================

  /**
   * Action: Select a seat
   * Valid from: IDLE, SELECTING_SEATS
   */
  selectSeat(seatId) {
    if (this.currentState === BookingStates.IDLE) {
      this.transition("selectSeat");
      this.bookingData.createdAt = new Date().toISOString();
      this.bookingData.bookingId = "BK" + Date.now();
    } else if (this.currentState !== BookingStates.SELECTING_SEATS) {
      console.warn(
        "[BookingState] Cannot select seat in current state:",
        this.currentState,
      );
      return false;
    }

    if (!this.bookingData.selectedSeats.includes(seatId)) {
      this.bookingData.selectedSeats.push(seatId);
      this.bookingData.selectedSeats.sort();
      this.updateTotalPrice();
      this.notifyListeners();
    }
    return true;
  }

  /**
   * Action: Deselect a seat
   * Valid from: SELECTING_SEATS
   */
  deselectSeat(seatId) {
    if (this.currentState !== BookingStates.SELECTING_SEATS) {
      return false;
    }

    const index = this.bookingData.selectedSeats.indexOf(seatId);
    if (index > -1) {
      this.bookingData.selectedSeats.splice(index, 1);
      this.updateTotalPrice();

      if (this.bookingData.selectedSeats.length === 0) {
        this.transition("clearSelection");
      } else {
        this.notifyListeners();
      }
    }
    return true;
  }

  /**
   * Action: Confirm seat selection
   * Valid from: SELECTING_SEATS
   */
  confirmSelection() {
    if (this.currentState !== BookingStates.SELECTING_SEATS) {
      return false;
    }

    if (this.bookingData.selectedSeats.length === 0) {
      console.warn("[BookingState] Cannot confirm: No seats selected");
      return false;
    }

    return this.transition("confirmSelection");
  }

  /**
   * Action: Confirm booking and proceed to payment
   * Valid from: SEATS_SELECTED
   */
  confirmBooking() {
    if (this.currentState !== BookingStates.SEATS_SELECTED) {
      return false;
    }

    const success = this.transition("confirmBooking");
    if (success) {
      this.startPaymentTimer(15 * 60); // 15 minutes
    }
    return success;
  }

  /**
   * Action: Start payment timer
   */
  startPaymentTimer(seconds) {
    this.timeRemaining = seconds;
    this.bookingData.expiresAt = new Date(
      Date.now() + seconds * 1000,
    ).toISOString();

    this.timer = setInterval(() => {
      this.timeRemaining--;

      if (this.timeRemaining <= 0) {
        this.handleTimeout();
      }
    }, 1000);
  }

  /**
   * Action: Handle timeout
   */
  handleTimeout() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    this.transition("timeout");
  }

  /**
   * Action: Process payment
   * Valid from: AWAITING_PAYMENT
   */
  processPayment(paymentMethod) {
    if (this.currentState !== BookingStates.AWAITING_PAYMENT) {
      return false;
    }

    this.bookingData.paymentMethod = paymentMethod;
    this.bookingData.transactionId = "TXN" + Date.now();

    return this.transition("processPayment");
  }

  /**
   * Action: Payment successful
   * Valid from: PROCESSING_PAYMENT
   */
  paymentSuccess() {
    if (this.currentState !== BookingStates.PROCESSING_PAYMENT) {
      return false;
    }

    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }

    this.bookingData.confirmedAt = new Date().toISOString();
    return this.transition("paymentSuccess");
  }

  /**
   * Action: Payment failed
   * Valid from: PROCESSING_PAYMENT
   */
  paymentFailure(reason) {
    if (this.currentState !== BookingStates.PROCESSING_PAYMENT) {
      return false;
    }

    console.warn("[BookingState] Payment failed:", reason);
    return this.transition("paymentFailure");
  }

  /**
   * Action: Cancel booking
   * Valid from: SELECTING_SEATS, SEATS_SELECTED, AWAITING_PAYMENT
   */
  cancel() {
    if (!this.canTransition("cancel")) {
      return false;
    }

    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }

    return this.transition("cancel");
  }

  /**
   * Action: Reset to initial state
   * Valid from: CANCELLED, EXPIRED
   */
  reset() {
    if (!this.canTransition("reset")) {
      return false;
    }

    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }

    this.bookingData = {
      bookingId: null,
      movieTitle: "",
      cinema: "",
      showtime: "",
      hall: "",
      selectedSeats: [],
      ticketType: "adult",
      pricePerSeat: 0,
      totalPrice: 0,
      paymentMethod: null,
      transactionId: null,
      createdAt: null,
      confirmedAt: null,
      expiresAt: null,
    };

    return this.transition("reset");
  }

  // ================================================================
  // HELPER METHODS
  // ================================================================

  /**
   * Set movie information
   */
  setMovieInfo(title, cinema, showtime, hall) {
    this.bookingData.movieTitle = title;
    this.bookingData.cinema = cinema;
    this.bookingData.showtime = showtime;
    this.bookingData.hall = hall;
  }

  /**
   * Set ticket type
   */
  setTicketType(type, pricePerSeat) {
    this.bookingData.ticketType = type;
    this.bookingData.pricePerSeat = pricePerSeat;
    this.updateTotalPrice();
  }

  /**
   * Update total price
   */
  updateTotalPrice() {
    this.bookingData.totalPrice =
      this.bookingData.selectedSeats.length * this.bookingData.pricePerSeat;
  }

  /**
   * Get booking summary
   */
  getSummary() {
    return {
      state: this.currentState,
      ...this.bookingData,
      timeRemaining: this.timeRemaining,
      stateHistory: this.stateHistory,
    };
  }

  /**
   * Check if booking is in a terminal state
   */
  isTerminal() {
    return [
      BookingStates.CONFIRMED,
      BookingStates.CANCELLED,
      BookingStates.EXPIRED,
    ].includes(this.currentState);
  }

  /**
   * Get available actions for current state
   */
  getAvailableActions() {
    return Object.keys(StateTransitions[this.currentState] || {});
  }
}

// Export for module usage
if (typeof module !== "undefined" && module.exports) {
  module.exports = { BookingState, BookingStates, StateTransitions };
}
