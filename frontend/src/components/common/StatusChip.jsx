import Chip from "./Chip";

/** Looks up label + colours from a status map (EVENT_STATUS / BOOKING_STATUS). */
export default function StatusChip({ status, map }) {
  const config = map[status];
  if (!config) return null;
  return <Chip className={config.className}>{config.label}</Chip>;
}
