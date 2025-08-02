import useSWR from "swr";
import { fetcher, tmdbAPI } from "../config";
import MovieCard from "../components/movie/MovieCard";
import { useEffect, useState } from "react";
import { useDebounce } from "../hooks/useDebounce";
import ReactPaginate from "react-paginate";
import Button from "../components/button/Button";
import { v4 as uuidv4 } from "uuid";
import useSWRInfinite from "swr/infinite";

const pageCount = 500;
let movies = [];

const MoviesPage = () => {
  const [nextPage, setNextPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [url, setUrl] = useState(tmdbAPI.getMovieList("now_playing"));
  const {
    data: dataLoadMore,
    size,
    setSize,
    isLoading,
  } = useSWRInfinite(
    (index) => url.replace("page=1", `page=${index + 1}`),
    fetcher
  );
  const { debounce } = useDebounce(searchTerm, 2000);
  const { data, isLoading: isLoadingMovie } = useSWR(url, fetcher);
  const handlePageClick = (event) => {
    setNextPage(event.selected + 1);
  };
  const handleSearchMovie = (e) => {
    setSearchTerm(() => e.target.value);
    setSize(1);
  };
  const issues = dataLoadMore
    ? dataLoadMore.reduce((array, item) => array.concat(item.results), [])
    : [];
  console.log("🚀 ~ MoviesPage ~ issues:", dataLoadMore);
  const isLoadingMore =
    isLoading ||
    (size > 0 && dataLoadMore && typeof dataLoadMore[size - 1] === "undefined");
  const isEmpty = dataLoadMore?.[0]?.results.length === 0;
  const isReachingEnd =
    isEmpty ||
    (dataLoadMore &&
      dataLoadMore[dataLoadMore.length - 1]?.results.length < 20);

  useEffect(() => {
    if (debounce) {
      setNextPage(1);
      setUrl(tmdbAPI.getMovieSearch(debounce, nextPage));
    } else {
      setUrl(tmdbAPI.getMovieList("now_playing", nextPage));
    }
  }, [debounce, nextPage]);
  if (debounce) movies = issues;
  else movies = data?.results || [];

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
        {isLoadingMovie ? (
          <div className="mx-auto border-4 rounded-full size-10 border-r-transparent border-primary animate-spin"></div>
        ) : (
          <>
            <div className="grid grid-cols-4 gap-8">
              {movies?.map((item) => (
                <MovieCard key={uuidv4()} {...item}></MovieCard>
              ))}
            </div>
          </>
        )}
        {debounce.length <= 0 ? (
          <div className={`${isLoadingMovie ? "hidden" : ""} page-nav`}>
            <ReactPaginate
              breakLabel="..."
              nextLabel=">"
              marginPagesDisplayed={1}
              pageRangeDisplayed={4}
              pageCount={pageCount}
              previousLabel="<"
              renderOnZeroPageCount={null}
              onPageChange={handlePageClick}
              className={
                "pagination flex items-center justify-center mt-10 gap-x-5"
              }
              pageLinkClassName="inline-block px-4 py-2 leading-none text-white border border-white rounded cursor-pointer bg-slate-900 hover:opacity-80"
              disableInitialCallback={true}
            ></ReactPaginate>
          </div>
        ) : (
          <div
            className={`flex items-center justify-center mt-10 gap-x-5 ${
              isLoading ? "hidden" : ""
            }`}
          >
            <Button
              disabled={isLoadingMore || isReachingEnd}
              className={`hover:opacity-80`}
              onClick={() => setSize(size + 1)}
            >
              {isLoadingMore
                ? "loading..."
                : isReachingEnd
                ? "no more issues"
                : "load more"}
            </Button>
          </div>
        )}
      </div>
    </>
  );
};

export default MoviesPage;
