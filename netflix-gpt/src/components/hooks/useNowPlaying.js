import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { addNowPlayingMovies } from "../../utils/movieSlice";
import { API_GET_OPTIONS } from "../../utils/constants";

const useNowPlaying = () => {
  let dispatch = useDispatch();
  // Fetch data from TMDB API and update the movie slice with the data
  let fetchMovies = async () => {
    let data = await fetch(
      "https://api.themoviedb.org/3/movie/now_playing",
      API_GET_OPTIONS
    );
    let json = await data.json();
    json.results.forEach((e) => {
      console.log(e.video);
    });

    dispatch(addNowPlayingMovies(json.results));
  };

  useEffect(() => {
    fetchMovies();
  }, []);
};

export default useNowPlaying;
