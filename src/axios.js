import axios from "axios";

const instance = axios.create({
  baseURL: "https://api.themoviedb.org/3", // ✅ correct TMDB base
});

export default instance;
