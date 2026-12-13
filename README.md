# Event Ticket Booking System
 
A full-stack application for browsing events, booking tickets and managing bookings, built as a Test-Driven Development (TDD) kata.
 
## Features
 
**Users**
- Register and log in with JWT authentication
- View upcoming events
- Search and filter events by name, venue, category, date range and price range
- Book one or more tickets
- View and cancel their own bookings
 
**Admins**
- User's  features plus
- Add, update and delete events
- Add seats to an event
 
## Business Rules
 
- Event codes are unique.
- The ticket count must be a whole number, at least 1 and no more than the seats available.
- Events that have already started cannot be booked.
- Each booking stores the user, event, ticket count, total price at the time of booking, booking time and status.
- Only the user who made a booking can cancel it, only before the event starts, and only once.
- Cancelling a booking returns its tickets to the available seats.
 
## Tech Stack
 
| Layer | Technology |
|---|---|
| Frontend | React, Tailwind CSS, HTML5, CSS3 |
| Backend | Node.js, Express |
| Database | MongoDB |
| Authentication | JSON Web Tokens (JWT) |
| Testing | Jest |
 
## API Endpoints
 
All endpoints except register and login require the header `Authorization: Bearer <token>`.
 
| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register a user | Public |
| POST | `/api/auth/login` | Log in and receive a token | Public |
| POST | `/api/auth/logout` | Delete token to logout | Public |  
| GET | `/api/events` | List and search upcoming events | User |
| POST | `/api/events` | Add an event | Admin |
| PUT | `/api/events/:id` | Update an event | Admin |
| DELETE | `/api/events/:id` | Delete an event | Admin |
| GET | `/api/bookings/my` | View your bookings | User,Admin |
POST | `/api/bookings/:id/cancel` | Cancel a booking | Booking owner |
| POST | `/api/events/:id` | Book tickets, e.g. `{ "tickets": 2 }` | User,Admin |
| POST | `/api/events/:id/` | Add seats, e.g. `{ "seats": 50 }` | Admin |
| 
 
## Getting Started
 
### Prerequisites
 
- [Node.js](https://nodejs.org/) (LTS version) and npm
- [MongoDB Community Server](https://www.mongodb.com/try/download/community)
- [Git](https://git-scm.com/)
- MongoDB Compass (optional, for viewing data)
 
### 1. Clone the repository
 
```bash
git clone <your-repository-url>
cd <project-folder>
```
 
### 2. Start MongoDB
 
> **Important:** Installing MongoDB Compass alone is not enough. Compass is only a viewer; the database server (`mongod`) comes with MongoDB Community Server. If the server is not already running, start it manually, especially if your editor (for example WebStorm) has not started anything for you.
 
On Windows, open a terminal and create the data folder once:
 
```bash
mkdir C:\data\db
```
 
Then start the server and keep this terminal open:
 
```bash
mongod --dbpath="C:\data\db"
```
 
- If `mongod` is not recognized, add MongoDB's `bin` folder (for example `C:\Program Files\MongoDB\Server\<version>\bin`) to your `PATH`.
- If you see an "address already in use" error on port 27017, MongoDB is probably already running as a Windows service, and you can skip this step.
 
### 3. Set up the backend
 
```bash
cd backend
npm install
```
 
Create a `.env` file in the `backend` folder:
 
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/event-booking
JWT_SECRET=replace-with-a-long-random-string
```
 
Start the server:
 
```bash
npm run dev
```
 
### 4. Set up the frontend
 
In a new terminal, from the project root:
 
```bash
cd frontend
npm install
npm run dev
```
 
Open the URL shown in the terminal (usually `http://localhost:5173` for Vite).
 
### 5. Create an admin account
 
TODO: describe how an admin is created in this project (seed script, database edit or registration option).
 
## Running Tests
 
```bash
cd backend
npm test 
```
 
## Test Report
 
TODO: paste the test output and coverage summary here, or add a screenshot.
 
![alt text](image.png)
 
## Screenshots
 
Save the images in a `screenshots/` folder using these names.
 
| Screen | Preview |
|---|---|
| Register / Login | ![Login](screenshots/login.png) |
| Events Dashboard | ![Dashboard](screenshots/dashboard.png) |
| Search and Filter | ![Search](screenshots/search.png) |
| Book Tickets | ![Booking](screenshots/booking.png) |
| My Bookings | ![My Bookings](screenshots/my-bookings.png) |
| Admin Panel | ![Admin](screenshots/admin.png) |
 
## My AI Usage
 
### Tools used
 
- Claude
- GitHub Copilot
- DeepSeek
 
### How I used them
 
- Brainstorming and generating the design layout of the different screens
- Generating frontend boilerplate
- Writing unit tests for backend functions
- Debugging errors
- Cleaning up and restructuring a messy codebase 
- Adding neccessary fix's with GitHub Copilot
- Drafting this README with Claude
 
The chat history for these sessions is in the [`prompts/`](prompts/) folder.
 
### How AI impacted my workflow
 
- Stood as a mentor to design UI
- Helped me as a frontend developer to develop and enhance frontend 
- Insisted as a tester to build tests
- Debug connection issues between frontend & backend
- Restructure and develop working code

At the end of the day I would say AI bridged my gaps such as
- more time consumtion to build code
- implement error free code
- debug early and unknown errors
- write tests that work on in-memory data records
- use new packages efficiently

 
