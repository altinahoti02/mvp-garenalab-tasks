import React, { useEffect, useState } from "react";
import {
  AllViewButton,
  GameListGridWrapper,
  GridHeaderWraper,
  ImageGrid,
} from "./styles";
import { useNavigate } from "react-router-dom";
import OptimizedImage from "../../components/OptimizedImage";
import { trackWindowScroll } from "react-lazy-load-image-component";

import { Skeleton } from "../Skeleton";
import { EmptyState } from "../EmptyState";

/* ================= TYPES ================= */
export type GameListProps = {
  name?: string;
  image: string;
  blurHash: string;
  popularity?: number;
};

export type GameListGridProps = {
  title?: string;
};

/* ================= COMPONENT ================= */
const GameListGrid: React.FC<GameListGridProps> = ({ title }) => {
  const router = useNavigate();
  const [games, setGames] = useState<GameListProps[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortByPopularity, setSortByPopularity] = useState(false);

  /* ========== FETCH GAMES FUNCTION ========== */
  const fetchGames = async (sort?: boolean) => {
    setLoading(true);
    try {
      let url = "http://localhost:3001/api/v1/games";
      if (sort) url += "?sort=popularity";

      const res = await fetch(url);
      const data = await res.json();

      if (!Array.isArray(data) || data.length === 0) {
        // fallback dummy data
        setGames([
          { image: "/images/game-dummy1.jpg", blurHash: "", popularity: 5 },
          { image: "/images/game-dummy2.jpg", blurHash: "", popularity: 10 },
          { image: "/images/game-dummy3.jpg", blurHash: "", popularity: 2 },
        ]);
      } else {
        setGames(data);
      }
    } catch (err) {
      console.error("Failed to fetch games", err);
      // fallback dummy
      setGames([
        { image: "/images/game-dummy1.jpg", blurHash: "", popularity: 5 },
        { image: "/images/game-dummy2.jpg", blurHash: "", popularity: 10 },
        { image: "/images/game-dummy3.jpg", blurHash: "", popularity: 2 },
      ]);
    }
    setLoading(false);
  };

  /* ========== HANDLE TOGGLE SORT ========== */
  const handleToggle = () => {
    const newValue = !sortByPopularity;
    setSortByPopularity(newValue);
    fetchGames(newValue);
  };

  /* ========== INITIAL FETCH ========== */
  useEffect(() => {
    fetchGames(sortByPopularity);
  }, []);

  return (
    <GameListGridWrapper>
      <GridHeaderWraper>
        <h1>{title}</h1>

        {/* SORT TOGGLE */}
        <button
          onClick={handleToggle}
          style={{
            padding: "6px 12px",
            backgroundColor: sortByPopularity ? "#16a34a" : "#444",
            color: "#fff",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",
            marginRight: "10px",
          }}
        >
          Sort by Popularity {sortByPopularity ? "ON" : "OFF"}
        </button>

        <AllViewButton>
          View all <img src="/images/userdashboard/view-all.png" alt="" />
        </AllViewButton>
      </GridHeaderWraper>

      <ImageGrid>
        {loading ? (
          [1, 2, 3, 4, 5].map((i) => <Skeleton.GameCard key={i} />)
        ) : games && games.length > 0 ? (
          games.map((item, key) => (
            <div
              key={key}
              onClick={() => router("/dashboard/game/" + (key + 1))}
              style={{ cursor: "pointer" }}
            >
              <OptimizedImage
                src={item.image}
                width="200px"
                height="auto"
                alt={item.name || `Game ${key + 1}`}
                blurHash={item.blurHash || ""}
              />
            </div>
          ))
        ) : (
          <EmptyState />
        )}
      </ImageGrid>
    </GameListGridWrapper>
  );
};

export default trackWindowScroll(GameListGrid);
