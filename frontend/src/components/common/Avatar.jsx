const getInitials = (name = "") =>
  name.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");

/** Initials avatar. Admins get the dark variant. */
export default function Avatar({ name, isAdmin = false, size = "md" }) {
  const dims = size === "lg" ? "h-12 w-12 text-base" : "h-9 w-9 text-[13px]";
  const colours = isAdmin ? "bg-ink text-white" : "bg-primary-soft text-primary-hover";
  return (
    <span className={`flex flex-none items-center justify-center rounded-full font-bold ${dims} ${colours}`} aria-hidden="true">
      {getInitials(name) || "?"}
    </span>
  );
}
