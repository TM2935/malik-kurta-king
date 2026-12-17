function Button({ children, onClick, variant = "primary" }) {
  const styles = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
  };

  return (
    <button
      onClick={onClick}
      className={`px-5 py-2 rounded-lg ${styles[variant]}`}
    >
      {children}
    </button>
  );
}

export default Button;