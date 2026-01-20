//logic + api

function Button({ children, variant = "primary", size = "md", ...props }) {
  return (
    <button className={`button ${variant} ${size}`} {...props}>
      {children}
    </button>
  );
}

export default Button;
