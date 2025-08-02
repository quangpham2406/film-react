import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import Button from "../button/Button";

const MovieCard = ({
  backdrop_path,
  title,
  release_date,
  vote_average,
  ...item
}) => {
  const date = new Date(release_date);
  const voteAverage = vote_average?.toFixed(1);
  const { id } = item;
  const navigate = useNavigate();
  return (
    <>
      <div className="p-3 text-white rounded-lg select-none movie-card bg-slate-800">
        <img
          src={`https://image.tmdb.org/t/p/original${backdrop_path}`}
          alt="this is Poster"
          className="object-cover rounded-lg w-full h-[250px] mb-5"
        />
        <h3 className="mb-3 text-xl font-bold line-clamp-1">
          {title || "This is title"}
        </h3>
        <div className="flex items-center justify-between mb-10 text-sm text-gray-400">
          <span>{date.getFullYear() || "0"}</span>
          <span className="flex items-center gap-x-1">
            {voteAverage || "0"}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="yellow"
              className="size-4"
            >
              <path
                fillRule="evenodd"
                d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
                clipRule="evenodd"
              />
            </svg>
          </span>
        </div>
        <Button
          bgColor="secondary"
          onClick={() => navigate(`/movie/${id}`)}
          full
        >
          Watch now
        </Button>
      </div>
    </>
  );
};
MovieCard.propTypes = {
  backdrop_path: PropTypes.string,
  title: PropTypes.string,
  release_date: PropTypes.string,
  vote_average: PropTypes.number,
};

export default MovieCard;
