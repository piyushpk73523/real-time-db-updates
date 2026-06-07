const pool = require("./db");

async function startDBListener(io) {
  const client = await pool.connect();

  await client.query("LISTEN order_changes");

  console.log("Listening for database changes...");

  client.on("notification", (msg) => {
    const data = JSON.parse(msg.payload);

    console.log("Database Updated:", data);

    io.emit("order_update", data);
  });
}

module.exports = startDBListener;
