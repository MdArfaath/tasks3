const countdown = require("./countdown");

async function run() {
  try {
    const msg = await countdown(5);
    console.log(msg);
  } catch (err) {
    console.error("Error:", err);
  }
}

run();