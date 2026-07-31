const Button = ({
  children,
  onClick,
  type = "button",
  className = "",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`rounded-xl bg-amber-600 px-6 py-3 font-medium text-white transition hover:bg-amber-700 ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;