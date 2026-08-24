# CineVerse

**Discover your next obsession.**

CineVerse is a premium, cinematic movie and TV discovery web app built with React, Vite, and Tailwind CSS, powered entirely by real-time data from [The Movie Database (TMDB)](https://www.themoviedb.org/). It's frontend-only — no backend, no database — with favorites and a watchlist persisted locally in your browser. No emojis are used in the website UI; interface symbols use Lucide icons.

---

## Features

- **Live TMDB data everywhere** — trending, popular, top-rated, now playing, upcoming, search, discover, and details all hit the real TMDB API. No hardcoded/demo data.
- **Global search** across movies, TV shows, and people, grouped results, debounced requests, skeleton loading states.
- **Discover page** with multi-select genre chips, language, year, rating, runtime, and sort filters.
- **"What are you in the mood for?"** — a mood-to-genre mapper (Adrenaline, Mind Bending, Scary, Romantic, Feel Good, Emotional, Cosmic, Mystery, Epic, Dramatic) that pulls live matching results.
- **Surprise Me** — a game-like random movie/TV generator with genre, rating, and era filters.
- **Full details pages** — synopsis, cast, crew, production companies, trailers (official YouTube trailers in a cinematic modal), and similar titles.
- **Where to Watch** — TMDB Watch Providers (Stream / Rent / Buy) with a region selector (India-first, plus US, UK, Canada, Australia, Germany, France, Japan) and JustWatch attribution.
- **CineVerse Picks** — a transparent, explainable recommendation score (genre match, rating, popularity, vote count, release recency) — not marketed as AI-powered.
- **Favorites & Watchlist ("My List")** — stored in `localStorage`, no login required, sortable by recently added / rating / release year.
- **Fully responsive** — desktop, tablet, and mobile, with a mobile bottom tab bar.
- **Cinematic animated background** — gradient blobs, star field, subtle grid, mouse-following glow — respects `prefers-reduced-motion`.
- **Accessible** — ARIA labels, visible focus states, keyboard navigable, alt text throughout.

---

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- Framer Motion
- Lucide React (icons)
- React Router
- TMDB API (v3 API key)

---

## Getting Started

### 1. Get a free TMDB API key

1. Create a free account at [themoviedb.org](https://www.themoviedb.org/signup).
2. Go to **Settings → API** and request a developer key (approved instantly for personal use).
3. Copy your **API Key (v3 auth)** from the API settings page. CineVerse uses the v3 API key only.

### 2. Configure your environment

```bash
cp .env.example .env
```

Open `.env` and paste your token:

```
VITE_TMDB_API_KEY=YOUR_TMDB_API_KEY
# OR, if you have the shorter v3 API key:
# VITE_TMDB_API_KEY=YOUR_TMDB_V3_API_KEY
```

### 3. Install and run

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

### 4. Build for production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
src/
├── components/       # Navbar, Hero, MediaCard, MovieRow, GenreSelector, MoodSelector,
│                      # SearchBar/SearchResults, TrailerModal, ProviderList, CastList,
│                      # CrewList, Rating, skeleton loaders, empty/error states, footer, etc.
├── pages/             # Home, Movies, TVShows, Discover, Trending, Search, Details,
│                      # Random, Watchlist, Person, NotFound
├── services/
│   └── tmdb.js         # Single TMDB API service — every request goes through here,
│                        # with an in-memory cache and centralized error handling
├── context/
│   └── AppContext.jsx   # Region + Favorites + Watchlist (persisted to localStorage)
├── hooks/
│   ├── useTMDB.js         # data-fetching hook (loading/error/refetch) + debounce hook
│   ├── useLocalStorage.js
│   └── useGenreLookup.js
├── utils/
│   ├── genres.js           # genre id maps + mood → genre mapping
│   ├── formatters.js        # date/runtime/rating/money formatting
│   └── recommendations.js    # "CineVerse Picks" scoring engine
├── App.jsx
├── main.jsx
└── index.css
```

---

## Notes on data & attribution

- This product uses the TMDB API but is not endorsed or certified by TMDB.
- Streaming availability data is powered by JustWatch, via TMDB's Watch Providers API. No streaming links are ever fabricated — if TMDB has no provider link for a title/region, the UI says so plainly.
- All recommendation scoring happens client-side using publicly available TMDB metadata (genre, rating, popularity, vote count, recency). It is explicitly labeled "CineVerse Picks," not "AI-powered."

## Deploying to Vercel

This project is configured as a frontend-only Vite SPA and includes `vercel.json` for client-side routing.

1. Push the `cineverse` folder to GitHub.
2. Import the repository into Vercel.
3. Keep the framework preset as **Vite**.
4. Add this Vercel environment variable:

```text
VITE_TMDB_API_KEY=YOUR_TMDB_API_KEY
# OR, if you have the shorter v3 API key:
# VITE_TMDB_API_KEY=YOUR_TMDB_V3_API_KEY
```

5. Deploy.

Vercel uses `npm run build` and publishes the generated `dist` directory automatically. Do not upload `.env` or any real TMDB token to GitHub.

Because this is frontend-only, `VITE_TMDB_API_KEY` is exposed to the browser after the Vite build. This is appropriate for a personal/demo deployment, but a high-traffic commercial application should use a server-side proxy instead.

## Troubleshooting

- **"TMDB API key required" screens everywhere** → you haven't set `VITE_TMDB_API_KEY` in `.env`, or the dev server needs a restart after adding it (Vite only reads `.env` on startup).
- **401 errors** → verify that `VITE_TMDB_API_KEY` contains your valid TMDB v3 API key and redeploy after changing the environment variable.
- **Rate limiting / slow loads** → the app caches identical requests in-memory for 5 minutes and debounces search input to minimize calls, but TMDB's free tier does have rate limits under heavy use.
