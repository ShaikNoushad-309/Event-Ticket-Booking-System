import { ROUTES } from "./routes";

// Same links on desktop navbar and the mobile slide-in menu.
// Admin sees the user links + "Admin dashboard".
const USER_LINKS = [
  { label: "Events", to: ROUTES.EVENTS, icon: "🎫" },
  { label: "My bookings", to: ROUTES.BOOKINGS, icon: "📋" },
];

const ADMIN_LINKS = [
  ...USER_LINKS,
  { label: "Admin dashboard", to: ROUTES.ADMIN, icon: "📊" },
];

export const getNavLinks = (role) => (role === "admin" ? ADMIN_LINKS : USER_LINKS);

export const FOOTER_COLUMNS = [
  { title: "Explore", links: [{ label: "Events", to: ROUTES.EVENTS }, { label: "My bookings", to: ROUTES.BOOKINGS }] },
  { title: "Company", links: [{ label: "About", to: "#" }, { label: "Contact", to: "#" }] },
  { title: "Legal", links: [{ label: "Terms", to: "#" }, { label: "Privacy", to: "#" }] },
];
