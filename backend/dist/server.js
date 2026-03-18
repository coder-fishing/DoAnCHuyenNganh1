import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import notesRouter from "./routes/notes.js";
import tasksRouter from "./routes/tasks.js";
dotenv.config();
await connectDB();
const app = express();
app.use(cors());
app.use(express.json());
app.get("/", (_req, res) => {
    res.send("API running");
});
app.use("/api/notes", notesRouter);
app.use("/api/tasks", tasksRouter);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
//# sourceMappingURL=server.js.map