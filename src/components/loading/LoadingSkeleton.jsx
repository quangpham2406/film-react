import PropTypes from "prop-types";

const LoadingSkeleton = ({ height, width, border }) => {
  return (
    <>
      <div
        className="skeleton"
        style={{
          width: width || "100%",
          height: height || "100px",
          borderRadius: border || "8px",
        }}
      ></div>
    </>
  );
};
LoadingSkeleton.propTypes = {
  width: PropTypes.string,
  height: PropTypes.string,
  border: PropTypes.string,
};

export default LoadingSkeleton;
