import React, { useEffect, useState } from "react";
import axios from "../axios";
import "./Banner.css";
import MovieModal from "./MovieModal"; // Make sure you have this
import requests from "../requests";

function Banner() {
  const [movie, setMovie] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(requests.fetchNetflixOriginals);
      setMovie(
        request.data.results[
          Math.floor(Math.random() * request.data.results.length - 1)
        ]
      );
      return request;
    }
    fetchData();
  }, []);

  function truncate(str, n) {
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
  }

  const bannerImage = movie?.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : movie?.poster_path
    ? `https://image.tmdb.org/t/p/original${movie.poster_path}`
    : "https://via.placeholder.com/1280x720?text=No+Banner";

  return (
    <>
      <header
        style={{
          backgroundSize: "cover",
          backgroundImage: `url("${bannerImage}")`,
          backgroundPosition: "center center",
          height: "100vh", // ensures full screen
        }}

      >
        <div className="banner__contents">
          <h1 className="banner__title">
            {movie?.title || movie?.name || movie?.original_name}
          </h1>
          <div className="banner__buttons">
            <button className="banner__button" onClick={() => setOpen(true)}>
              Play ▶
            </button>
            <button className="banner__button">My List +</button>
          </div>
          <h1 className="banner__description">
            {truncate(movie?.overview, 150)}
          </h1>
        </div>
        <div className="banner--fadeBottom" />
      </header>

      {/* Movie Modal */}
      {open && (
        <MovieModal isOpen={open} onClose={() => setOpen(false)} item={movie} />
      )}
    </>
  );
}

export default Banner;
