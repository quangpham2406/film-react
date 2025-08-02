import { Swiper, SwiperSlide } from "swiper/react";
import MovieCard from "./MovieCard";
import PropTypes from "prop-types";
import useSWR from "swr";
import { fetcher, tmdbAPI } from "../../config";
import { useState, useEffect } from "react";
import LoadingSkeleton from "../loading/LoadingSkeleton";
const MovieList = ({ type = "now_playing" }) => {
  const [movies, setMovies] = useState([]);
  const { data, isLoading } = useSWR(tmdbAPI.getMovieList(type), fetcher);
  useEffect(() => {
    if (!isLoading && data) setMovies(data.results);
  }, [isLoading, data]);
  return (
    <div className="movie-list">
      <Swiper grabCursor="true" spaceBetween={20} slidesPerView={"4"}>
        {isLoading ? (
          <>
            <SwiperSlide>
              <div className="p-3 rounded-lg select-none movie-card bg-slate-800">
                <div className="mb-5">
                  <LoadingSkeleton height={"250px"}></LoadingSkeleton>
                </div>
                <h3 className="mb-3">
                  <LoadingSkeleton height={"30px"}></LoadingSkeleton>
                </h3>
                <div className="flex items-center justify-between mb-10">
                  <span>
                    <LoadingSkeleton
                      width={"25px"}
                      height={"20px"}
                    ></LoadingSkeleton>
                  </span>
                  <span>
                    <LoadingSkeleton
                      width={"25px"}
                      height={"20px"}
                    ></LoadingSkeleton>
                  </span>
                </div>
                <LoadingSkeleton height={"40px"}></LoadingSkeleton>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="p-3 rounded-lg select-none movie-card bg-slate-800">
                <div className="mb-5">
                  <LoadingSkeleton height={"250px"}></LoadingSkeleton>
                </div>
                <h3 className="mb-3">
                  <LoadingSkeleton height={"30px"}></LoadingSkeleton>
                </h3>
                <div className="flex items-center justify-between mb-10">
                  <span>
                    <LoadingSkeleton
                      width={"25px"}
                      height={"20px"}
                    ></LoadingSkeleton>
                  </span>
                  <span>
                    <LoadingSkeleton
                      width={"25px"}
                      height={"20px"}
                    ></LoadingSkeleton>
                  </span>
                </div>
                <LoadingSkeleton height={"40px"}></LoadingSkeleton>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="p-3 rounded-lg select-none movie-card bg-slate-800">
                <div className="mb-5">
                  <LoadingSkeleton height={"250px"}></LoadingSkeleton>
                </div>
                <h3 className="mb-3">
                  <LoadingSkeleton height={"30px"}></LoadingSkeleton>
                </h3>
                <div className="flex items-center justify-between mb-10">
                  <span>
                    <LoadingSkeleton
                      width={"25px"}
                      height={"20px"}
                    ></LoadingSkeleton>
                  </span>
                  <span>
                    <LoadingSkeleton
                      width={"25px"}
                      height={"20px"}
                    ></LoadingSkeleton>
                  </span>
                </div>
                <LoadingSkeleton height={"40px"}></LoadingSkeleton>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="p-3 rounded-lg select-none movie-card bg-slate-800">
                <div className="mb-5">
                  <LoadingSkeleton height={"250px"}></LoadingSkeleton>
                </div>
                <h3 className="mb-3">
                  <LoadingSkeleton height={"30px"}></LoadingSkeleton>
                </h3>
                <div className="flex items-center justify-between mb-10">
                  <span>
                    <LoadingSkeleton
                      width={"25px"}
                      height={"20px"}
                    ></LoadingSkeleton>
                  </span>
                  <span>
                    <LoadingSkeleton
                      width={"25px"}
                      height={"20px"}
                    ></LoadingSkeleton>
                  </span>
                </div>
                <LoadingSkeleton height={"40px"}></LoadingSkeleton>
              </div>
            </SwiperSlide>
          </>
        ) : (
          movies?.map(
            ({ backdrop_path, title, release_date, vote_average, ...item }) => {
              return (
                <SwiperSlide key={item.id}>
                  <MovieCard
                    backdrop_path={backdrop_path}
                    title={title}
                    release_date={release_date}
                    vote_average={vote_average}
                    {...item}
                  ></MovieCard>
                </SwiperSlide>
              );
            }
          )
        )}
      </Swiper>
    </div>
  );
};

MovieList.propTypes = {
  type: PropTypes.string,
};
export default MovieList;
