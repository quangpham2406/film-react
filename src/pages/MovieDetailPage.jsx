import { useParams } from "react-router-dom";
import useSWR from "swr";
import { fetcher, tmdbAPI } from "../config";
import { SwiperSlide, Swiper } from "swiper/react";
import MovieCard from "../components/movie/MovieCard";
import PropTypes from "prop-types";
const MovieDetailPage = () => {
  const { movieId } = useParams();
  const { data, isLoading } = useSWR(tmdbAPI.getMovieDetail(movieId), fetcher);
  if (!data)
    return (
      <div className="mx-auto border-4 rounded-full my-[30vh] size-10 border-primary border-r-transparent animate-spin"></div>
    );
  const { backdrop_path, poster_path, title, genres, overview } = data;

  return (
    <>
      {!isLoading && (
        <div className="py-10">
          <div className="w-full h-[600px] relative">
            <div className="absolute inset-0 bg-black bg-opacity-70"></div>
            <div
              className="bg-no-repeat size-full"
              style={{
                backgroundImage: `url(https://image.tmdb.org/t/p/original${backdrop_path})`,
                backgroundSize: "cover",
                backgroundPosition: "right bottom 65%",
              }}
            ></div>
          </div>
          <div className="w-full h-[400px] max-w-[800px] mx-auto -mt-[200px] z-10 relative pb-10">
            <img
              src={`https://image.tmdb.org/t/p/original${poster_path}`}
              alt=""
              className="object-cover size-full rounded-xl"
              style={{
                objectPosition: "0 10%",
              }}
            />
          </div>
          <h1 className="mb-10 text-4xl font-bold text-center text-white">
            {title}
          </h1>
          {genres.length > 0 && (
            <div className="flex items-center justify-center mb-10 gap-x-5">
              {genres.map((gen) => (
                <span
                  className="px-4 py-2 border rounded select-none border-primary text-primary"
                  key={gen.id}
                >
                  {gen.name}
                </span>
              ))}
            </div>
          )}
          <p className="leading-relaxed max-w-[600px] mx-auto text-justify tracking-wider mb-10">
            {overview}
          </p>
          <MovieMeta></MovieMeta>
          <MovieMeta type="videos"></MovieMeta>
          <MovieMeta type="similar"></MovieMeta>
        </div>
      )}
    </>
  );
};
function MovieMeta({ type = "credits" }) {
  const { movieId } = useParams();
  const { data, isLoading } = useSWR(
    tmdbAPI.getMovieMeta(movieId, type),
    fetcher
  );
  if (!data) return null;
  if (type === "credits") {
    const { cast } = data;
    if (!cast || cast.length <= 0) return null;
    return (
      <div className="py-10">
        <h2 className="mb-10 text-3xl text-center">Casts</h2>
        <div className="grid grid-cols-4 gap-5">
          {!isLoading &&
            cast.slice(0, 4).map((item) => (
              <div className="cast-item" key={item.id}>
                <img
                  src={`https://image.tmdb.org/t/p/original${item.profile_path}`}
                  alt=""
                  className="w-full h-[350px] object-cover rounded-lg mb-3"
                />
                <h3 className="text-xl font-medium">{item.name}</h3>
              </div>
            ))}
        </div>
      </div>
    );
  } else {
    const results = data?.results || [];
    if (!results || results.length <= 0) return null;
    if (type === "videos") {
      return (
        <div className="py-10">
          {!isLoading &&
            results.slice(0, 1).map((item) => (
              <div key={item.id}>
                <h3 className="inline-block p-3 mb-5 text-xl font-medium bg-secondary">
                  {item.name}
                </h3>
                <div className="w-full aspect-video">
                  <iframe
                    width="560"
                    height="315"
                    src={`https://www.youtube.com/embed/${item.key}?si=uHhFff3GXuJJMkRN`}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="object-fill size-full"
                  ></iframe>
                </div>
              </div>
            ))}
        </div>
      );
    } else {
      return (
        <div className="py-10">
          <h2 className="mb-10 text-3xl font-medium">Similar movies</h2>
          <Swiper grabCursor="true" spaceBetween={20} slidesPerView={"4"}>
            {!isLoading &&
              results
                ?.slice(0, 10)
                .map(
                  ({
                    backdrop_path,
                    title,
                    release_date,
                    vote_average,
                    ...item
                  }) => {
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
                )}
          </Swiper>
        </div>
      );
    }
  }
}
MovieMeta.propTypes = {
  type: PropTypes.string.isRequired,
};
// function MovieCredits() {
//   const { movieId } = useParams();
//   const { data, isLoading } = useSWR(
//     tmdbAPI.getMovieMeta(movieId, type),
//     fetcher
//   );
//   if (!data) return null;
//   const { cast } = data;
//   if (!cast || cast.length <= 0) return null;
//   return (
//     <div className="py-10">
//       <h2 className="mb-10 text-3xl text-center">Casts</h2>
//       <div className="grid grid-cols-4 gap-5">
//         {!isLoading &&
//           cast.slice(0, 4).map((item) => (
//             <div className="cast-item" key={item.id}>
//               <img
//                 src={`https://image.tmdb.org/t/p/original${item.profile_path}`}
//                 alt=""
//                 className="w-full h-[350px] object-cover rounded-lg mb-3"
//               />
//               <h3 className="text-xl font-medium">{item.name}</h3>
//             </div>
//           ))}
//       </div>
//     </div>
//   );
// }

// function MovieVideo() {
//   const { movieId } = useParams();
//   const { data, isLoading } = useSWR(tmdbAPI.getMovieVideos(movieId), fetcher);
//   if (!data) return null;
//   const videos = data?.results || [];
//   if (!videos || videos.length <= 0) return null;
//   return (
//     <div className="py-10">
//       {!isLoading &&
//         videos.slice(0, 1).map((item) => (
//           <div key={item.id}>
//             <h3 className="inline-block p-3 mb-5 text-xl font-medium bg-secondary">
//               {item.name}
//             </h3>
//             <div className="w-full aspect-video">
//               <iframe
//                 width="560"
//                 height="315"
//                 src={`https://www.youtube.com/embed/${item.key}?si=uHhFff3GXuJJMkRN`}
//                 title="YouTube video player"
//                 frameBorder="0"
//                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
//                 referrerPolicy="strict-origin-when-cross-origin"
//                 allowFullScreen
//                 className="object-fill size-full"
//               ></iframe>
//             </div>
//           </div>
//         ))}
//     </div>
//   );
// }

// function MovieSimilar() {
//   const { movieId } = useParams();
//   const { data, isLoading } = useSWR(tmdbAPI.getMovieSimilar(movieId), fetcher);
//   if (!data) return null;
//   const similar = data?.results || [];
//   if (!similar || similar.length <= 0) return null;
//   return (
//     <div className="py-10">
//       <h2 className="mb-10 text-3xl font-medium">Similar movies</h2>
//       <Swiper grabCursor="true" spaceBetween={20} slidesPerView={"4"}>
//         {!isLoading &&
//           similar
//             ?.slice(0, 10)
//             .map(
//               ({
//                 backdrop_path,
//                 title,
//                 release_date,
//                 vote_average,
//                 ...item
//               }) => {
//                 return (
//                   <SwiperSlide key={item.id}>
//                     <MovieCard
//                       backdrop_path={backdrop_path}
//                       title={title}
//                       release_date={release_date}
//                       vote_average={vote_average}
//                       {...item}
//                     ></MovieCard>
//                   </SwiperSlide>
//                 );
//               }
//             )}
//       </Swiper>
//     </div>
//   );
// }

export default MovieDetailPage;
