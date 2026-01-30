class PriceDisplayObserver extends Observer {
  constructor(elementId) {
    super("PriceDisplayObserver");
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
      this.element.innerText = state.formattedTotal;
      this.element.classList.add("price-updated");
      setTimeout(() => {
        this.element.classList.remove("price-updated");
      }, 300);
    }
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = PriceDisplayObserver;
}
