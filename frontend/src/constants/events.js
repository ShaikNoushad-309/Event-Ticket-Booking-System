export const CATEGORIES = ["Music", "Tech", "Comedy", "Sports", "Workshop"];

export const CITIES = ["All cities", "Bengaluru", "Hyderabad", "Mumbai", "Pune", "Kolkata"];

export const ROLES = [
  { value: "user", label: "User", hint: "Book events" },
  { value: "admin", label: "Admin", hint: "Manage events" },
];

// Status → label + chip colours (used by <StatusChip />)
export const EVENT_STATUS = {
  available: { label: "Available", className: "bg-success-soft text-success" },
  few: { label: "Few left", className: "bg-warning-soft text-warning" },
  sold: { label: "Sold out", className: "bg-danger-soft text-danger" },
  started: { label: "Started", className: "bg-disabled text-ink-soft" },
};

export const BOOKING_STATUS = {
  confirmed: { label: "Confirmed", className: "bg-success-soft text-success" },
  cancelled: { label: "Cancelled", className: "bg-danger-soft text-danger" },
  started: { label: "Started", className: "bg-disabled text-ink-soft" },
};
