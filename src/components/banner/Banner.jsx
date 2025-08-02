import { fetcher, tmdbAPI } from "../../config";
import useSWR from "swr";
import { Swiper, SwiperSlide } from "swiper/react";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import LoadingSkeleton from "../loading/LoadingSkeleton";
import Button from "../button/Button";
import { useNavigate } from "react-router-dom";

const Banner = () => {
  const { data, isLoading: isLoadingData } = useSWR(
    tmdbAPI.getMovieList("popular"),
    fetcher
  );

  const movie = data?.results || [];
  return (
    <section className="banner h-[500px] page-container mb-20">
      <div className="relative rounded-lg select-none size-full">
        <Swiper grabCursor={true} slidesPerView={1}>
          {isLoadingData ? (
            <SwiperSlide>
              <LoadingSkeleton height={"100%"}></LoadingSkeleton>
            </SwiperSlide>
          ) : (
            movie.map((item) => {
              return (
                <SwiperSlide key={item.id}>
                  <BannerItem item={item}></BannerItem>
                </SwiperSlide>
              );
            })
          )}
        </Swiper>
      </div>
    </section>
  );
};

function BannerItem({ item }) {
  const { title, poster_path, genre_ids, id } = item;
  const navigate = useNavigate();
  const [category, setCategory] = useState([]);
  const { data, isLoading } = useSWR(tmdbAPI.getMovieGenre(), fetcher);
  useEffect(() => {
    const handleCategory = (value) => {
      const category = value.filter((items) =>
        genre_ids?.some((something) => items.id === something)
      );
      return setCategory(category);
    };
    if (!isLoading) {
      handleCategory(data?.genres);
    }
    // const categoryForFilm = category.filter(())
  }, [data, genre_ids, isLoading]);

  return !isLoading ? (
    <>
      <div
        className="absolute inset-0 rounded-lg overlay bg-gradient-to-t
           from-[rgba(0,0,0,0.5)] to-[rgba(0,0,0,0.5)]"
      ></div>
      <img
        src={`https://image.tmdb.org/t/p/original${poster_path}`}
        alt="poster"
        className="object-cover object-top rounded-lg size-full"
      />
      <div className="absolute w-full text-white left-5 bottom-5">
        <h2 className="mb-5 text-3xl font-bold">{title}</h2>
        <div className="flex items-center mb-8 -white gap-x-3">
          {category.map((value) => {
            return (
              <span
                key={value.id}
                className="px-4 py-2 border border-white rounded-md"
              >
                {value.name || ""}
              </span>
            );
          })}
        </div>
        <Button
          className={"font-medium w-auto"}
          onClick={() => navigate(`/movie/${id}`)}
        >
          Watch now
        </Button>
      </div>
    </>
  ) : (
    <LoadingSkeleton height={"100%"}></LoadingSkeleton>
  );
}
BannerItem.propTypes = {
  title: PropTypes.string,
  poster_path: PropTypes.string,
  item: PropTypes.object,
};
export default Banner;
