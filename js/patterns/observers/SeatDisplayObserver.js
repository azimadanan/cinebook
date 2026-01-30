class SeatDisplayObserver extends Observer {
  constructor(elementId) {
    super("SeatDisplayObserver");
    this.elementId = elementId;
    this.element = null;
  }

  init() {
    this.element = document.getElementById(this.elementId);
  }

  update(state) {
    if (!this.element) {
      this.init();
    }

    if (this.element) {
      if (state.selectedSeats.length > 0) {
        this.element.innerText = state.selectedSeats.join(", ");
      } else {
        this.element.innerText = "-";
      }
    }
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = SeatDisplayObserver;
}
