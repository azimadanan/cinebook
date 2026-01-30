class ConfirmButtonObserver extends Observer {
  constructor(elementId) {
    super("ConfirmButtonObserver");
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
      this.element.innerText = `Confirm - ${state.seatCount} ticket(s)`;

      if (state.seatCount === 0) {
        this.element.classList.add("disabled");
        this.element.disabled = true;
      } else {
        this.element.classList.remove("disabled");
        this.element.disabled = false;
      }
    }
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = ConfirmButtonObserver;
}
