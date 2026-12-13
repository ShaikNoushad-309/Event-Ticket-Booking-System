export default function CloseButton({ onClick, label = "Close", className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`flex h-11 w-11 flex-none cursor-pointer items-center justify-center rounded-[10px] bg-[#F4F4F8] text-base transition-colors hover:bg-line ${className}`}
    >
      ✖️
    </button>
  );
}
