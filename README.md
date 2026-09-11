# MyTicket

MyTicket is an event ticketing platform providing a seamless experience for attendees, organizers, and administrators.

## Tech Stack
- **Backend:** Node.js, Express, Prisma ORM, PostgreSQL
- **Frontend:** React 18, Vite, Tailwind CSS, Zustand, React Router v6
- **Auth:** JWT (access + refresh tokens)
- **Payments:** M-Pesa (Daraja API) + Stripe
- **Containerization:** Docker + Docker Compose
- **Queue:** Redis + BullMQ
- **Validation:** Joi (backend), Zod (frontend)

## Prerequisites
- Docker
- Docker Compose

## Quick Start
1. Clone the repository
2. Copy the example environment variables file:
   ```bash
   cp .env.example .env
   ```
3. Start the application using Docker Compose:
   ```bash
   docker compose up -d
   ```
4. Access the application at `http://localhost:3000`

## API Documentation
[Link to API Documentation (TBD)]

## Project Structure
- `/client` - Frontend React application
- `/server` - Backend Node.js application
- `/scripts` - Utility scripts (e.g., database initialization)

## Environment Variables
See `.env.example` for a complete list of required environment variables.
