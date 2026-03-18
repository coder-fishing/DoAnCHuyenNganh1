import express, { Router } from "express";
import { getTasks, createTask, updateTask, deleteTask } from "../controllers/taskContoller.js";
import { verifyJWTOptional } from "../middleware/auth.js";

const router: Router = express.Router();

router.get("/", verifyJWTOptional, getTasks);
router.post("/", verifyJWTOptional, createTask);
router.put("/:id", verifyJWTOptional, updateTask);
router.delete("/:id", verifyJWTOptional, deleteTask);

export default router;