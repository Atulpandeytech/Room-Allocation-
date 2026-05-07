# StayScape Airbnb Clone

A MERN-style Airbnb clone starter with a polished React frontend and an Express API that serves property listings, detail views, and booking payloads.

## Stack

- React 19 + Vite
- Node.js + Express 5
- MongoDB-ready backend with Mongoose connection support
- TypeScript across client and server

## Features

- Destination search and quick filters
- Featured property hero
- Property grid with favorites and ratings
- Host dashboard and booking summary UI
- Express API for health, listings, and bookings
- MongoDB connection hook with sample-data fallback when no database is configured

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the root or server folder based on `.env.example`.

3. Start the app in development mode:

```bash
npm run dev
```

4. Build both client and server:

```bash
npm run build
```

## Environment

The backend accepts:

- `PORT` - server port, defaults to `5000`
- `MONGODB_URI` - optional MongoDB connection string

## Scripts

- `npm run dev` - run the client and server together
- `npm run build` - compile both projects
- `npm run start` - start the server from `dist`
- `npm run lint` - lint both workspaces

## Notes

- The client proxies `/api` calls to the local backend during development.
- If `MONGODB_URI` is not set, the API still starts and serves the built-in sample stays.
