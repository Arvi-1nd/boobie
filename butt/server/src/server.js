import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
res.json({
message: "Welcome to Bestie.exe 💀",
status: "Backend is running!"
});
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
console.log("Bestie.exe server running on port 5000");
});
