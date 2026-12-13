// ⚠️ Placeholder data ONLY so the UI renders. Replace with API data.

export const mockUser = { name: "Aarav Rao", email: "aarav@example.com", role: "user" };
// export const mockAdmin = { name: "Admin", email: "admin@example.com", role: "admin" };

export const mockAdmin = { name: "", email: "", role: "" };

export const mockEvents = [
  { id: 1, name: "Monsoon Indie Nights", category: "Music", venue: "Phoenix Arena, Bengaluru", dateLabel: "18 – 19 Jan 2027", priceLabel: "₹799 – ₹2,499", status: "available", bookedSeats: 1240, totalSeats: 2000 },
  { id: 2, name: "Founders & Funders Summit", category: "Tech", venue: "Convention Hall, Hyderabad", dateLabel: "24 Jan 2027 · 9 AM – 6 PM", priceLabel: "₹1,500 – ₹4,000", status: "few", bookedSeats: 278, totalSeats: 300 },
  { id: 3, name: "Stand-up Saturday", category: "Comedy", venue: "The Laugh Room, Mumbai", dateLabel: "19 Dec 2026 · 8 PM", priceLabel: "₹499 – ₹999", status: "sold", bookedSeats: 150, totalSeats: 150 },
  { id: 4, name: "City Sunrise 10K Run", category: "Sports", venue: "Marine Drive, Mumbai", dateLabel: "11 Dec 2026 · 6 AM", priceLabel: "₹600", status: "started", bookedSeats: 800, totalSeats: 1000 },
  { id: 5, name: "Watercolour Weekend", category: "Workshop", venue: "Art House, Pune", dateLabel: "9 – 10 Jan 2027", priceLabel: "₹1,200", status: "available", bookedSeats: 18, totalSeats: 40 },
  { id: 6, name: "Raga Fusion Evening", category: "Music", venue: "Kala Mandir, Kolkata", dateLabel: "2 Feb 2027 · 7 PM", priceLabel: "₹350 – ₹1,800", status: "available", bookedSeats: 96, totalSeats: 400 },
];

export const mockBookings = [
  { id: "EB-20812", eventName: "City Sunrise 10K Run", venue: "Marine Drive, Mumbai", dateLabel: "Fri, 11 Dec 2026 · 6:00 AM", tickets: 1, amountLabel: "₹600", status: "started", cancellable: false },
  { id: "EB-20905", eventName: "Watercolour Weekend", venue: "Art House, Pune", dateLabel: "Sat, 9 Jan 2027 · 10:00 AM", tickets: 1, amountLabel: "₹1,200", status: "confirmed", cancellable: true },
  { id: "EB-20931", eventName: "Monsoon Indie Nights", venue: "Phoenix Arena, Bengaluru", dateLabel: "Mon, 18 Jan 2027 · 6:00 PM", tickets: 2, amountLabel: "₹1,598", status: "confirmed", cancellable: true },
  { id: "EB-20977", eventName: "Founders & Funders Summit", venue: "Convention Hall, Hyderabad", dateLabel: "Sun, 24 Jan 2027 · 9:00 AM", tickets: 1, amountLabel: "₹1,500", status: "confirmed", cancellable: true },
];
