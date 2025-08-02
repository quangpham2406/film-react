import PropTypes from "prop-types";

const Button = ({
  onClick,
  className,
  full = false,
  type = "button",
  bgColor = "primary",
  children,
  disabled = false,
  ...props
}) => {
  let bgClassName = "bg-primary";
  switch (bgColor) {
    case "primary":
      bgClassName = "bg-primary";
      break;
    case "secondary":
      bgClassName = "bg-secondary";
      break;
    default:
      break;
  }
  return (
    <>
      <button
        disabled={disabled}
        type={type}
        onClick={onClick}
        className={`${
          full ? "w-full" : ""
        } px-6 py-3 capitalize rounded-lg ${bgClassName} ${className}
        ${disabled ? "opacity-80" : ""}`}
        {...props}
      >
        {children}
      </button>
    </>
  );
};
Button.propTypes = {
  onClick: PropTypes.func,
  className: PropTypes.string,
  children: PropTypes.string,
  type: PropTypes.string,
  bgColor: PropTypes.string,
  full: PropTypes.bool,
  disabled: PropTypes.bool,
};
export default Button;
