import express from "express";
import { createGame, getGames } from "../controllers/GamesController";

const router = express.Router();

router.route("/").post(createGame);

router.route("/").get(getGames);

export default router;
