const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

let bots = {};
let maintenance = { enabled: false, message: "" };

// Bot sends data here
app.post("/heartbeat", (req, res) => {
  const { botId } = req.body;

  bots[botId] = {
    lastPing: Date.now(),
    status: "online"
  };

  res.json({ success: true });
});

// Website gets data from here
app.get("/status", (req, res) => {
  const now = Date.now();

  for (let id in bots) {
    if (now - bots[id].lastPing > 60000) {
      bots[id].status = "offline";
    }
  }

  res.json({ bots, maintenance });
});

app.listen(PORT, () => {
  console.log("Server running...");
});