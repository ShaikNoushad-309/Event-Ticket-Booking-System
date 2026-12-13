/** Small pill label. Pass colour classes via className. */
export default function Chip({ className = "bg-primary-soft text-primary-hover", children }) {
  return (
    <span className={`inline-flex h-[26px] items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-xs font-semibold ${className}`}>
      {children}
    </span>
  );
}
