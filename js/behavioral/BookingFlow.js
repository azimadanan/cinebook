/**
 * BookingFlow Class
 * Implements Flow-Based Construction Design
 */
class BookingFlow {
  constructor() {
    this.flowState = {
      currentStep: null,
      steps: [],
      errors: [],
      startTime: null,
      endTime: null,
      success: false,
    };
    this.activities = [];
    this.decisionPoints = [];
  }

  /**
   * Log activity for flow tracking
   */
  logActivity(name, status = "executing") {
    const activity = {
      name,
      status,
      timestamp: new Date().toISOString(),
    };
    this.activities.push(activity);
    console.log(`[BookingFlow] ${status.toUpperCase()}: ${name}`);
    return activity;
  }

  /**
   * Log decision point
   */
  logDecision(condition, result) {
    const decision = {
      condition,
      result,
      timestamp: new Date().toISOString(),
    };
    this.decisionPoints.push(decision);
    console.log(`[BookingFlow] DECISION: ${condition} = ${result}`);
    return decision;
  }

  /**
   * MAIN FLOW: Confirm Booking Process
   *
   * This is the main flow-based operation that follows the activity diagram.
   * Each step corresponds to an activity node in the diagram.
   */
  async confirmBooking(bookingManager) {
    console.log(
      "═══════════════════════════════════════════════════════════════",
    );
    console.log("           BOOKING CONFIRMATION FLOW STARTED");
    console.log(
      "═══════════════════════════════════════════════════════════════",
    );

    this.flowState.startTime = new Date().toISOString();
    this.flowState.currentStep = "start";

    try {
      // ============================================================
      // ACTIVITY 1: Start Booking
      // ============================================================
      this.logActivity("Start Booking", "started");
      const state = bookingManager.getState();
      this.logActivity("Start Booking", "completed");

      // ============================================================
      // ACTIVITY 2: Validate Seats
      // ============================================================
      this.logActivity("Validate Seats", "started");
      const seatCount = state.selectedSeats.length;
      this.logActivity("Validate Seats", "completed");

      // ============================================================
      // DECISION POINT 1: Check if seats are selected
      // ============================================================
      const seatsValid = seatCount > 0;
      this.logDecision("seats > 0", seatsValid);

      if (!seatsValid) {
        // BRANCH: No seats selected - Show Error
        this.logActivity("Show Error", "started");
        const error = "Please select at least one seat.";
        this.flowState.errors.push(error);
        this.logActivity("Show Error", "completed");

        this.flowState.success = false;
        this.flowState.endTime = new Date().toISOString();

        return {
          success: false,
          error: error,
          flow: this.getFlowSummary(),
        };
      }

      // ============================================================
      // ACTIVITY 3: Get Ticket Type
      // ============================================================
      this.logActivity("Get Ticket Type", "started");
      const ticketType = state.ticketType;
      this.logActivity("Get Ticket Type", "completed");

      // ============================================================
      // ACTIVITY 4: Calculate Price (Table Lookup)
      // ============================================================
      this.logActivity("Calculate Price (Table Lookup)", "started");

      // Use PricingController if available
      let pricing;
      if (typeof pricingController !== "undefined") {
        pricing = pricingController.calculatePrice({
          ticketType: ticketType,
          date: new Date(),
          time: state.showtime || "12:00",
          hallType: "standard",
          quantity: seatCount,
        });
      } else {
        pricing = {
          pricing: {
            total: state.pricePerSeat * seatCount,
          },
          formatted: {
            total: `RM ${(state.pricePerSeat * seatCount).toFixed(2)}`,
          },
        };
      }
      this.logActivity("Calculate Price (Table Lookup)", "completed");

      // ============================================================
      // FORK: Parallel Activities
      // ============================================================
      console.log(
        "[BookingFlow] ═══════════ FORK (Parallel Execution) ═══════════",
      );

      // PARALLEL ACTIVITY 1: Create Tickets
      const createTicketsPromise = this.createTickets(state);

      // PARALLEL ACTIVITY 2: Update UI
      const updateUIPromise = this.updateUI(state, pricing);

      // PARALLEL ACTIVITY 3: Save to Storage
      const saveStoragePromise = this.saveToStorage(bookingManager);

      // ============================================================
      // JOIN: Wait for all parallel activities
      // ============================================================
      const [tickets, uiUpdated, storageSaved] = await Promise.all([
        createTicketsPromise,
        updateUIPromise,
        saveStoragePromise,
      ]);

      console.log(
        "[BookingFlow] ═══════════ JOIN (All Parallel Complete) ═══════════",
      );

      // ============================================================
      // ACTIVITY 8: Validate Booking
      // ============================================================
      this.logActivity("Validate Booking", "started");
      const bookingValid = this.validateBookingData(state, tickets);
      this.logActivity("Validate Booking", "completed");

      // ============================================================
      // DECISION POINT 2: Check if booking is valid
      // ============================================================
      this.logDecision("booking valid", bookingValid);

      if (!bookingValid) {
        // BRANCH: Invalid booking - Show Validation Error
        this.logActivity("Show Validation Error", "started");
        const error = "Booking validation failed. Please try again.";
        this.flowState.errors.push(error);
        this.logActivity("Show Validation Error", "completed");

        this.flowState.success = false;
        this.flowState.endTime = new Date().toISOString();

        return {
          success: false,
          error: error,
          flow: this.getFlowSummary(),
        };
      }

      // ============================================================
      // ACTIVITY 9: Start Timer
      // ============================================================
      this.logActivity("Start Timer", "started");
      const timerId = this.startPaymentTimer(15 * 60);
      this.logActivity("Start Timer", "completed");

      // ============================================================
      // ACTIVITY 10: Navigate to Combo
      // ============================================================
      this.logActivity("Navigate to Combo", "started");
      // Navigation will be handled by the caller
      this.logActivity("Navigate to Combo", "completed");

      // ============================================================
      // FINAL NODE: Success
      // ============================================================
      this.flowState.success = true;
      this.flowState.endTime = new Date().toISOString();

      console.log(
        "═══════════════════════════════════════════════════════════════",
      );
      console.log("           BOOKING CONFIRMATION FLOW COMPLETED");
      console.log(
        "═══════════════════════════════════════════════════════════════",
      );

      return {
        success: true,
        tickets: tickets,
        pricing: pricing,
        timerId: timerId,
        navigateTo: "combo.html",
        flow: this.getFlowSummary(),
      };
    } catch (error) {
      this.logActivity("Error Handler", "error");
      this.flowState.errors.push(error.message);
      this.flowState.success = false;
      this.flowState.endTime = new Date().toISOString();

      return {
        success: false,
        error: error.message,
        flow: this.getFlowSummary(),
      };
    }
  }

  /**
   * PARALLEL ACTIVITY: Create Tickets using Factory
   */
  async createTickets(state) {
    this.logActivity("Create Tickets (Parallel)", "started");

    const tickets = [];

    if (typeof TicketFactory !== "undefined") {
      state.selectedSeats.forEach((seat) => {
        const ticket = TicketFactory.createTicket(
          state.ticketType,
          state.movieTitle,
          seat,
          state.showtime,
        );
        tickets.push(ticket.getDetails());
      });
    } else {
      state.selectedSeats.forEach((seat) => {
        tickets.push({
          type: state.ticketType,
          movie: state.movieTitle,
          seat: seat,
          showtime: state.showtime,
          price: state.pricePerSeat,
        });
      });
    }

    this.logActivity("Create Tickets (Parallel)", "completed");
    return tickets;
  }

  /**
   * PARALLEL ACTIVITY: Update UI
   */
  async updateUI(state, pricing) {
    this.logActivity("Update UI (Parallel)", "started");

    // Simulate UI update
    const uiElements = {
      priceDisplay: pricing.formatted?.total || `RM ${state.totalPrice}`,
      seatDisplay: state.selectedSeats.join(", "),
      ticketCount: state.selectedSeats.length,
    };

    this.logActivity("Update UI (Parallel)", "completed");
    return uiElements;
  }

  /**
   * PARALLEL ACTIVITY: Save to Storage
   */
  async saveToStorage(bookingManager) {
    this.logActivity("Save to Storage (Parallel)", "started");

    if (typeof bookingManager.saveToStorage === "function") {
      bookingManager.saveToStorage();
    }

    // Also save tickets to localStorage
    const state = bookingManager.getState();
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("bookingState", JSON.stringify(state));
    }

    this.logActivity("Save to Storage (Parallel)", "completed");
    return true;
  }

  /**
   * Validate booking data
   */
  validateBookingData(state, tickets) {
    // Check all required fields are present
    if (!state.movieTitle || state.movieTitle.trim() === "") {
      return false;
    }
    if (!state.selectedSeats || state.selectedSeats.length === 0) {
      return false;
    }
    if (!tickets || tickets.length === 0) {
      return false;
    }
    if (tickets.length !== state.selectedSeats.length) {
      return false;
    }
    return true;
  }

  /**
   * Start payment timer
   */
  startPaymentTimer(seconds) {
    const timerId = "timer_" + Date.now();

    if (typeof localStorage !== "undefined") {
      localStorage.setItem("paymentTimerStart", Date.now().toString());
      localStorage.setItem("paymentTimerDuration", seconds.toString());
    }

    return timerId;
  }

  /**
   * Get flow execution summary
   */
  getFlowSummary() {
    return {
      activities: this.activities,
      decisionPoints: this.decisionPoints,
      totalActivities: this.activities.length,
      totalDecisions: this.decisionPoints.length,
      cyclomaticComplexity: this.calculateCyclomaticComplexity(),
      duration:
        this.flowState.startTime && this.flowState.endTime
          ? new Date(this.flowState.endTime) -
            new Date(this.flowState.startTime)
          : null,
      success: this.flowState.success,
      errors: this.flowState.errors,
    };
  }

  /**
   * Calculate Cyclomatic Complexity
   *
   * Using: V(G) = D + 1
   * Where D = number of decision points
   */
  calculateCyclomaticComplexity() {
    // In our flow, we have 2 decision points:
    // 1. Seat validation (seats > 0)
    // 2. Booking validation (booking valid)
    const decisionPoints = 2;
    const cyclomaticComplexity = decisionPoints + 1;

    return {
      formula: "V(G) = D + 1",
      decisionPoints: decisionPoints,
      result: cyclomaticComplexity,
      interpretation:
        cyclomaticComplexity <= 10
          ? "Simple, low risk"
          : cyclomaticComplexity <= 20
            ? "More complex, moderate risk"
            : "Complex, high risk",
    };
  }
}

// Create global instance
const bookingFlow = new BookingFlow();

// Export for module usage
if (typeof module !== "undefined" && module.exports) {
  module.exports = { BookingFlow };
}
