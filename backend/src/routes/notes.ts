import express, { Router } from "express";
import {
  getNotes,
  createNote,
  getNoteById,
  deleteNote,
} from "./../controllers/notesController.js";
import { verifyJWTOptional } from "../middleware/auth.js";

const router: Router = express.Router();

router.get("/test", (_req, res) => {
  res.json({ message: "API working - MongoDB connected successfully!" });
});
router.get("/", verifyJWTOptional, getNotes);
router.post("/", verifyJWTOptional, createNote);
router.get("/:id", verifyJWTOptional, getNoteById);
router.delete("/:id", verifyJWTOptional, deleteNote);

export default router;
