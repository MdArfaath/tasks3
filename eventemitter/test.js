const EventEmitter = require("./eventemitter");

const emitter = new EventEmitter();

// Register listener
emitter.on("taskAdded", (task) => {
  console.log("New task received:", task);
});

// Emit an event
emitter.emit("taskAdded", { id: 101, title: "Study CAPM" });

// Remove listeners
emitter.off("taskAdded");

// Now emit again → nothing will happen
emitter.emit("taskAdded", { id: 102, title: "Learn JavaScript" });