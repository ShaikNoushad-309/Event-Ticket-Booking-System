export default function Backdrop({ visible, onClick }) {
  return (
    <div
      onClick={onClick}
      aria-hidden="true"
      className={`absolute inset-0 bg-ink/55 transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"}`}
    />
  );
}
