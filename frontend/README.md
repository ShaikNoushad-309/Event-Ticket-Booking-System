# EventBook — Frontend

React 19 + Vite + Tailwind CSS v4 + React Router. The frontend connects to the
EventBook API for authentication, event management, and bookings.

## Run
```bash
npm install
npm run dev        # http://localhost:5173  → /login, /events, /bookings, /admin
```

Set `VITE_API_URL` to override the default API URL (`http://localhost:3000`).

## Structure
```
src/
├─ App.jsx                 # routes
├─ index.css               # Tailwind + design tokens (@theme): bg-primary, text-ink, border-line …
├─ constants/              # routes, nav links per role, categories, status → chip colours
├─ services/api.js         # authenticated API client
├─ hooks/
│  ├─ useMountTransition.js  # keeps overlays mounted for exit animations
│  └─ useOverlay.js          # body scroll-lock + Esc to close
├─ layouts/MainLayout.jsx  # Navbar + page + Footer (set the real logged-in user here)
├─ pages/
│  ├─ AuthPage.jsx            # 1 · Log in / Register
│  ├─ EventsPage.jsx          # 2 · Events (search, filters, cards, booking)
│  ├─ MyBookingsPage.jsx      # 3 · My bookings (user + admin)
│  └─ AdminDashboardPage.jsx  # 4 · Admin dashboard (+ 5 · Add seats popup)
└─ components/
   ├─ common/   Button, Input, PasswordInput, Select, Textarea, Checkbox, FormField,
   │            Chip, StatusChip, Avatar, RoleBadge, Logo, QuantityStepper, Pagination,
   │            Modal (bottom sheet on phone / dialog ≥640px), Drawer, Backdrop,
   │            CloseButton, EmptyState, PageHeader
   ├─ layout/   Navbar, MobileMenu (5 · slide-in menu), NavItem, UserBadge, Footer
   ├─ auth/     AuthHero, AuthTabs, LoginForm, RegisterForm, RoleSelector
   ├─ events/   EventCard, EventMeta, UserBookingActions, EventGrid, EventsHero, SearchBar,
   │            FilterPanel, FilterSidebar (lg+), FilterDrawer (<lg), CategoryPills, ResultsCount
   ├─ bookings/ BookingsTable (lg+), BookingList + BookingCard (<lg), BookingActionCell
   └─ admin/    EventFormPanel (collapsible), EventForm, AdminEventsToolbar,
                AdminEventActions, SeatsProgress, AddSeatsModal, StatTile
```

## Breakpoints
- `< 768px` phone: hamburger → slide-in menu, filters in a drawer, bookings as cards
- `768–1023px` tablet: inline nav, 2-column grids
- `≥ 1024px` desktop: filter sidebar, bookings table, 3-column grids

## Data flow
- Authentication uses HTTP-only cookies and restores the session on load.
- Events, bookings, and admin actions are loaded from and persisted to the API.
- Event and booking API records are converted into the display models expected by the UI.
