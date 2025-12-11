

class EventEmitter {

  constructor() {
    this.events = {};   // store events and their callbacks
  }


  // Register a callback for an event
  
  on(eventName, callback) {
    if (!this.events[eventName]) {
      this.events[eventName] = [];
    }
    this.events[eventName].push(callback);
  }

  // Trigger an event and pass data
  emit(eventName, data) {
    const listeners = this.events[eventName];
    if (listeners) {
      listeners.forEach(cb => cb(data));
    }
  }

  // Remove all listeners for an event
  off(eventName) {
    delete this.events[eventName];
  }
}

module.exports = EventEmitter;
