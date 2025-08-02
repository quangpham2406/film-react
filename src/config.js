export const fetcher = (url) =>
  Promise.all([
    fetch(url),
    new Promise((resolve) => setTimeout(resolve, 1000)),
  ]).then(([value]) => {
    if (!value.ok) {
      const error = new Error("An error occurred while fetching the data.");
      // Attach extra info to the error object.
      error.info = value.json();
      error.status = value.status;
      throw error;
    }
    return value.json();
  });

export const apiKey = "ebd5779df4a0c052b86b558436c07c70";
const tmdbEndpoint = "https://api.themoviedb.org/3/movie";
const tmdbSearchpoint = "https://api.themoviedb.org/3/search/movie";
export const tmdbAPI = {
  getMovieList: (type, page = 1) =>
    `${tmdbEndpoint}/${type}?api_key=${apiKey}&page=${page}`,
  getMovieDetail: (movieId) => `${tmdbEndpoint}/${movieId}?api_key=${apiKey}`,
  getMovieMeta: (movieId, type) =>
    `${tmdbEndpoint}/${movieId}/${type}?api_key=${apiKey}`,
  // getMovieVideos: (movieId) =>
  //   `${tmdbEndpoint}/${movieId}/videos?api_key=${apiKey}`,
  // getMovieSimilar: (movieId) =>
  //   `${tmdbEndpoint}/${movieId}/similar?api_key=${apiKey}`,
  getMovieSearch: (param, page = 1) =>
    `${tmdbSearchpoint}?query=${param}&api_key=${apiKey}&page=${page}`,
  getMovieGenre: () =>
    "https://api.themoviedb.org/3/genre/movie/list?api_key=ebd5779df4a0c052b86b558436c07c70",
};
