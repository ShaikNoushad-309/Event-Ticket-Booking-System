# EventBook — Frontend (UI boilerplate)

React 19 + Vite + Tailwind CSS v4 + React Router. **UI only** — every data action is a `// TODO` handler.

## Run
```bash
npm install
npm run dev        # http://localhost:5173  → /login, /events, /bookings, /admin
```

## Structure
```
src/
├─ App.jsx                 # routes
├─ index.css               # Tailwind + design tokens (@theme): bg-primary, text-ink, border-line …
├─ constants/              # routes, nav links per role, categories, status → chip colours
├─ data/mockData.js        # ⚠️ placeholder data — replace with API data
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

## Wiring functionality
- Forms (`LoginForm`, `RegisterForm`, `SearchBar`, `FilterPanel`, `EventForm`) call `onSubmit/onApply`
  with plain objects from `FormData` (fields have `name`s). Inputs use `forwardRef`, so react-hook-form also works.
- `EventCard` is shared: pass `actions={<UserBookingActions/>}` or `actions={<AdminEventActions/>}`
  and optional children (e.g. `<SeatsProgress/>`).
- Event `status`: `available | few | sold | started`. Booking `status`: `confirmed | started`.
- Emojis (🗑️ ✏️ ➕ ☰ ✖️ 👁️ 📍 📅 🔍 🎛️ 🎟️ 🚪 …) are placeholders — swap for your icon library.
