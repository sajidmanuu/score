import express from "express";
import { createMatch, getMatches, updateScore } from "../controllers/matchController.js";

const router = express.Router();

router.post("/", createMatch);
router.get("/", getMatches);
router.put("/:id/score", updateScore);

export default router;