import PropTypes from "prop-types";
const Paginate = ({
  totalPages,
  page,
  event,
  setNextPage,
  tailWindCss,
  active,
}) => {
  const beginArray =
    page - 3 < 0 ? 0 : page - 3 >= totalPages - 5 ? totalPages - 5 : page - 3;
  return (
    <>
      <span className="cursor-pointer">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-6"
          onClick={() =>
            setNextPage((page) => (page - 1 <= 0 ? page : page - 1))
          }
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 19.5 8.25 12l7.5-7.5"
          />
        </svg>
      </span>
      <span
        className={`${tailWindCss}`}
        onClick={() => event(1)}
        style={page === 1 ? active : null}
      >
        1
      </span>
      {page >= 5 ? "..." : ""}
      {Array.from({ length: 5 }, (_, i) => beginArray + i + 1)?.map(
        (item, index) => {
          if (item === 1 || item >= totalPages) return null;
          return (
            <span
              key={index}
              className={`${tailWindCss}`}
              onClick={() => event(item)}
              style={item === page ? active : null}
            >
              {item}
            </span>
          );
        }
      )}
      {page >= totalPages - 3 ? "" : "..."}
      <span
        className={`${tailWindCss}`}
        onClick={() => event(totalPages)}
        style={page === totalPages ? active : null}
      >
        {totalPages}
      </span>
      <span className="cursor-pointer">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-6"
          onClick={() =>
            setNextPage((page) => (page + 1 >= totalPages ? page : page + 1))
          }
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m8.25 4.5 7.5 7.5-7.5 7.5"
          />
        </svg>
      </span>
    </>
  );
};
Paginate.propTypes = {
  totalPages: PropTypes.number.isRequired,
  page: PropTypes.number.isRequired,
  setNextPage: PropTypes.func.isRequired,
  event: PropTypes.func.isRequired,
  tailWindCss: PropTypes.string,
  active: PropTypes.object,
};

export default Paginate;
