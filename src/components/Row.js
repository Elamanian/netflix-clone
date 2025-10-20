import React, { useEffect, useState } from "react";
import axios from "../axios"; // your axios instance
import "./Row.css";
import MovieModal from "./MovieModal";

const base_url = "https://image.tmdb.org/t/p/original/";

function Row({ title, fetchUrl, isLargeRow }) {
  const [movies, setMovies] = useState([]);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(fetchUrl);
      // 🚫 filter out adult content
      const safeMovies = request.data.results.filter((movie) => !movie.adult);
      setMovies(safeMovies);
    }
    fetchData();
  }, [fetchUrl]);

  const handleOpen = (movie) => {
    setSelected(movie);
    setOpen(true);
  };

  return (
    <div className="row">
      <h2>{title}</h2>
      <div className="row__posters">
        {movies.map((movie) => {
          // Try poster -> backdrop -> placeholder
          const imgUrl = movie.poster_path
            ? `${base_url}${movie.poster_path}`
            : movie.backdrop_path
            ? `${base_url}${movie.backdrop_path}`
            : "https://via.placeholder.com/300x450?text=No+Image";

          return (
            <img
              key={movie.id}
              className={`row__poster ${isLargeRow && "row__posterLarge"}`}
              src={imgUrl}
              alt={movie.title || movie.name || "No Title"}
              onClick={() => handleOpen(movie)}
            />
          );
        })}
      </div>

      {/* Modal for trailer */}
      <MovieModal
        isOpen={open}
        onClose={() => setOpen(false)}
        item={selected}
      />
    </div>
  );
}

export default Row;
