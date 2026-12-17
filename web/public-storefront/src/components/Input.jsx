function Input({ placeholder, type = "text" }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className="border rounded-lg p-2 w-full"
    />
  );
}

export default Input;