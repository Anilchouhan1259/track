const express = require("express");
const app = express();

const PORT = 3000;

app.set("trust proxy", true);

app.use((req, res, next) => {
    const ip =
        req.headers["x-forwarded-for"]?.split(",")[0] ||
        req.socket.remoteAddress;

    console.log(`[${new Date().toISOString()}] IP: ${ip} | ${req.method} ${req.url}`);
    next();
});

app.get("/", (req, res) => {
    res.send("Hello, your visit is logged in server console.");
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});