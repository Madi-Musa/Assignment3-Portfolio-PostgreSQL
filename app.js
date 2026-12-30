const express = require("express");
const profileRoutes = require("./routes/profileRoutes");
const pool = require("./config/db");

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Portfolio Management System");
});

app.use("/api/profiles", profileRoutes);

app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
    if (err.status === 400) {
        return res.status(400).json({
            error: "Invalid request data"
        });
    }

    if (err.code === "23505") {
        return res.status(409).json({
            error: "Email already exists"
        });
    }

    res.status(500).json({
        error: "Internal Server Error"
    });
});

async function startServer() {
    try {
        const result = await pool.query("SELECT current_database() AS db");

        if (result.rows[0].db !== "portfolio_db") {
            throw new Error("Wrong database");
        }

        console.log("Connected to PostgreSQL: portfolio_db");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
            console.log("http://localhost:3000/api/profiles");
        });
    } catch (error) {
        console.error("Database connection failed");
        process.exit(1);
    }
}

startServer();