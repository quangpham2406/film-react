import useSWR from "swr";
import { fetcher } from "../config";
import MovieCard from "../components/movie/MovieCard";
import { useEffect, useState } from "react";
import { useDebounce } from "../hooks/useDebounce";
import Paginate from "../components/movie/Paginate";

const MoviesPageWithPaginate = () => {
  const [nextPage, setNextPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [url, setUrl] = useState(
    `https://api.themoviedb.org/3/movie/popular?api_key=ebd5779df4a0c052b86b558436c07c70`
  );
  const debounceUrl = useDebounce(searchTerm, 2000);
  const { data, isLoading } = useSWR(url, fetcher);
  const handleSearchMovie = (e) => {
    setSearchTerm(e.target.value);
  };
  // const [movies, setMovies] = useState([]);
  // useEffect(() => {
  //   if (!isLoading && data) {
  //     if (debounceUrl.length > 0) {
  //       setUrl(
  //         `https://api.themoviedb.org/3/search/movie?query=${debounceUrl}&api_key=ebd5779df4a0c052b86b558436c07c70`
  //       );
  //     } else if (debounceUrl.length <= 0) {
  //       setUrl(
  //         "https://api.themoviedb.org/3/movie/popular?api_key=ebd5779df4a0c052b86b558436c07c70"
  //       );
  //     }
  //     setMovies(data.results);
  //   }
  // }, [data, debounceUrl, isLoading]);
  useEffect(() => {
    if (debounceUrl) {
      setUrl(
        `https://api.themoviedb.org/3/search/movie?query=${debounceUrl}&api_key=ebd5779df4a0c052b86b558436c07c70&page=${nextPage}`
      );
    } else {
      setUrl(
        `https://api.themoviedb.org/3/movie/popular?api_key=ebd5779df4a0c052b86b558436c07c70&page=1&page=${nextPage}`
      );
    }
  }, [debounceUrl, nextPage]);
  const movies = data?.results || [];
  const totalPages = 500;
  const handleOnClickPage = (numberPage) => {
    setNextPage(numberPage);
  };
  return (
    <>
      <div className="py-10 page-container">
        <div className="flex mb-10">
          <div className="flex-1">
            <input
              type="text"
              className="w-full p-4 text-lg text-white rounded-l-lg outline-none bg-slate-800"
              placeholder="Type here to search..."
              onChange={handleSearchMovie}
            />
          </div>
          <button className="p-4 text-white rounded-r-lg bg-primary">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
              />
            </svg>
          </button>
        </div>
        {isLoading ? (
          <div className="mx-auto border-4 rounded-full size-10 border-r-transparent border-primary animate-spin"></div>
        ) : (
          <>
            <div className="grid grid-cols-4 gap-8">
              {movies?.map((item) => (
                <MovieCard key={item.id} {...item}></MovieCard>
              ))}
            </div>
            <div className="flex items-center justify-center mt-10 gap-x-5 ">
              <Paginate
                totalPages={totalPages}
                page={nextPage}
                event={handleOnClickPage}
                setNextPage={setNextPage}
                tailWindCss={
                  "inline-block px-4 py-2 leading-none text-white border border-white rounded cursor-pointer bg-slate-900 hover:opacity-80"
                }
                active={{ borderColor: "#F62682", backgroundColor: "#F62682" }}
              ></Paginate>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default MoviesPageWithPaginate;
