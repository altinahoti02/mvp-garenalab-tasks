import express from "express";
import { StatusCodes } from "http-status-codes";
import Games from "../models/GamesModel";

interface IGame {
  name: string;
  chain: string;
  image: string;
  categories: {
    p2e?: boolean;
    Action?: boolean;
    metaverse?: boolean;
  };
  popularity?: number;
}

// CREATE a new game
export const createGame = async (req: express.Request, res: express.Response) => {
  try {
    const game: IGame | any = await Games.create({ ...req.body });

    res.status(StatusCodes.CREATED).json({
      game,
    });
  } catch (error) {
    console.error("Error creating game:", error);
    res.status(StatusCodes.BAD_REQUEST).json({ error: "Failed to create game", details: error });
  }
};

// GET all games + optional sort
export const getGames = async (req: express.Request, res: express.Response) => {
  try {
    const { sort } = req.query;

    
    let query = Games.find();

    
    if (sort === "popularity") {
      query = query.sort({ popularity: -1 }); 
    }

    const games = await query; 

    res.status(StatusCodes.OK).json(games);
  } catch (error) {
    console.error("Error fetching games:", error);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Failed to fetch games", details: error });
  }
};
