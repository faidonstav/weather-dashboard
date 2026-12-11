import express from "express";
import { startWeatherService, getSnapshot } from "./weatherService.js";

const app = express();
const PORT = process.env.PORT || 3001;

app.get("/api/health", (req, res) => {
    res.json({ status: "ok"});
});

app.get("/api/capitals-weather", (req, res) => {
    const snapshot = getSnapshot();

    if(!snapshot.updatedAt) {
        return res.status(503).json({ error: "Weather data is not ready yet" });
    }

    res.set("Cache-Control", "public, max-age=300");
    res.json(snapshot);
});

app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
    startWeatherService();
});