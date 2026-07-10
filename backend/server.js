import express from "express";
import cors from "cors";

const app = express();
const port = process.env.PORT || 5000;

app.use(cors({ origin: true }));
app.use(express.json());

const assets = [
  { id: 1, device_name: "Core Firewall", status: "active" },
  { id: 2, device_name: "Data Center Router", status: "active" },
  { id: 3, device_name: "Edge Switch", status: "inactive" },
  { id: 4, device_name: "Application Server", status: "active" },
  { id: 5, device_name: "Database Cluster", status: "active" },
  { id: 6, device_name: "Backup Node", status: "inactive" },
];

function computeMetrics() {
  const activeCount = assets.filter((asset) => asset.status === "active").length;
  const inactiveCount = assets.length - activeCount;

  return {
    server_status: inactiveCount > 0 ? "degraded" : "online",
    cpu_usage_pct: `${Math.round(35 + activeCount * 6)}%`,
    memory_usage_pct: `${Math.round(40 + activeCount * 5)}%`,
    active_firewalls: assets.filter((asset) => asset.device_name.toLowerCase().includes("firewall") && asset.status === "active").length,
    monitored_devices: assets.length,
  };
}

app.get("/api/assets", (_req, res) => {
  res.json(assets);
});

app.put("/api/assets/:id", (req, res) => {
  const assetId = Number(req.params.id);
  const { status } = req.body;

  if (!["active", "inactive"].includes(status)) {
    return res.status(400).json({ error: "Invalid status value" });
  }

  const asset = assets.find((item) => item.id === assetId);
  if (!asset) {
    return res.status(404).json({ error: "Asset not found" });
  }

  asset.status = status;
  return res.json(asset);
});

app.get("/api/metrics", (_req, res) => {
  res.json(computeMetrics());
});

app.get("/", (_req, res) => {
  res.send({ message: "Sentinel API backend is running." });
});

app.listen(port, () => {
  console.log(`Sentinel backend listening at http://localhost:${port}`);
});
