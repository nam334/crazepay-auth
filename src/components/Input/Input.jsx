function Input({ type = "input", label, error, ...props }) {
  return (
    <>
      <label className="label">{label}</label>
      <input className="input" type={type} {...props} />
      {error && <span className="error">{error}</span>}
    </>
  );
}

export default Input;
