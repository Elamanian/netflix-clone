import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom";
import YouTube from "react-youtube";
import axios from "../axios";
import "./MovieModal.css";

const YT_OPTS = {
  height: "390",
  width: "100%",
  playerVars: { autoplay: 1 },
};

const IMG = "https://image.tmdb.org/t/p/w500";

function MovieModal({ isOpen, onClose, item }) {
  const [videoKey, setVideoKey] = useState(null);
  const [loading, setLoading] = useState(false);

  const isTV =
    item?.media_type === "tv" ||
    (!!item?.first_air_date && !item?.release_date);

  useEffect(() => {
    if (!isOpen || !item) return;

    const fetchTrailer = async () => {
      try {
        setLoading(true);
        const type = isTV ? "tv" : "movie";
        const { data } = await axios.get(
          `/${type}/${item.id}/videos?api_key=YOUR_TMDB_API_KEY&language=en-US`
        );

        const results = data.results || [];
        const trailer =
          results.find(
            (v) =>
              v.site === "YouTube" &&
              /trailer/i.test(v.type) &&
              /official/i.test(v.name || "")
          ) ||
          results.find(
            (v) => v.site === "YouTube" && /trailer/i.test(v.type)
          ) ||
          results.find((v) => v.site === "YouTube");

        setVideoKey(trailer ? trailer.key : null);
      } catch {
        setVideoKey(null);
      } finally {
        setLoading(false);
      }
    };

    fetchTrailer();
  }, [isOpen, item, isTV]);

  if (!isOpen || !item) return null;

  return ReactDOM.createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>

        <div className="modal-header">
          <img
            src={
              item.backdrop_path
                ? `${IMG}${item.backdrop_path}`
                : item.poster_path
                ? `${IMG}${item.poster_path}`
                : ""
            }
            alt=""
          />
          <div className="modal-title">
            <h2>{item.title || item.name || item.original_name}</h2>
            {item.vote_average && (
              <span className="rating">★ {item.vote_average.toFixed(1)}</span>
            )}
          </div>
        </div>

        <p className="modal-overview">{item.overview}</p>

        <div className="modal-trailer">
          {loading && <div className="loading">Loading trailer…</div>}
          {!loading && videoKey && (
            <YouTube videoId={videoKey} opts={YT_OPTS} />
          )}
          {!loading && !videoKey && (
            <div className="no-trailer">No trailer available.</div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

export default MovieModal;
