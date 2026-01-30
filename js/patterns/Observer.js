class Observer {
  constructor(name = "Observer") {
    if (this.constructor === Observer) {
      throw new Error(
        "Observer is an abstract class and cannot be instantiated directly",
      );
    }
    this.name = name;
  }

  update(state) {
    throw new Error("update() must be implemented by concrete observer");
  }

  getName() {
    return this.name;
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = Observer;
}
