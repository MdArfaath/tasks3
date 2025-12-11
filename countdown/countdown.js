function countdown(seconds) {
  return new Promise((resolve, reject) => {

    if (isNaN(seconds) || seconds < 0) {
      return reject("Input must be a positive number");
    }

    let current = seconds;
    console.log("Countdown Started...");

    function tick() {
      console.log(current + " seconds remaining");

      if (current === 0) {
        resolve("Countdown finished!");
      } else {
        current--;
        setTimeout(tick, 1000);
      }
    }

    tick();
  });
}

module.exports = countdown;
