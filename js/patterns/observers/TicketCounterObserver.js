class TicketCounterObserver extends Observer {
  constructor(elementId) {
    super("TicketCounterObserver");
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
      const typeName =
        state.ticketType.charAt(0).toUpperCase() + state.ticketType.slice(1);

      if (state.seatCount > 0) {
        this.element.innerText = `${typeName} x ${state.seatCount}`;
      } else {
        this.element.innerText = "";
      }
    }
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = TicketCounterObserver;
}
