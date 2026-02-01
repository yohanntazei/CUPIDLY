function SexButton({ label, value, current, onSelect }) {
  const active = current === value;
  return (
    <button
      type="button"
      className={`sex-button ${active ? "active" : ""}`}
      onClick={() => onSelect(value)}
    >
      {label}
    </button>
  );
}

export default SexButton;
