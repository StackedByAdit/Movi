# 🎬 Movi — Modern Movie Discovery Platform

Movi is a high-performance frontend application that enables users to explore, search, and discover movies in real time using live API data. A sleek and responsive movie discovery web application built using modern React practices. It allows users to explore trending movies, search for titles in real-time, and experience a smooth, dynamic UI powered by live API data.

Built with a focus on performance optimization, clean UI/UX, and efficient data fetching, Movi demonstrates production-level frontend engineering skills.

---

## Features

- Real-time movie search with debouncing (optimized API usage)
- Trending & popular movies section
- Fast and responsive UI (Vite-powered)
- Clean, modern design using TailwindCSS
- Dynamic data fetching from TMDB API
- Fully responsive layout across devices
- Efficient state management using React Hooks

---

## Tech Stack

### Frontend

- React (Functional Components + Hooks)
- TypeScript (if used — remove if not)
- TailwindCSS
- Vite

### API

- TMDB (The Movie Database API)

---

## System Design

Movi follows a component-driven architecture focused on reusability and performance.

- Debounced search to reduce unnecessary API calls
- Separation of concerns via reusable components
- Efficient rendering using React Hooks (`useState`, `useEffect`)
- Optimized API interaction and error handling

---

## Application Flow

1. User opens the app
2. Trending movies are fetched and displayed
3. User searches for a movie
4. Input is debounced to prevent excessive API calls
5. Filtered results are fetched and rendered dynamically
6. UI updates instantly with new data

---

## Installation

```bash
# Clone repository
git clone https://github.com/StackedByAdit/Movi.git

# Install dependencies
npm install

# Start development server
npm run dev

📦 Installation

# Clone repository
git clone https://github.com/StackedByAdit/Movi.git

# Install dependencies
npm install

# Start development server
npm run dev


 ##  Environment Variables

VITE_TMDB_API_KEY=your_api_key
📁 Project Structure
## Project Structure

movi/
│
├── public/
│   ├── frame.png
│   ├── logo.png
│   ├── logo.svg
│   ├── no-movie.png
│   ├── poster.png
│   ├── search.svg
│   └── star.svg
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
│
├── .env.local
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts


📊 Future Enhancements

 User authentication (watchlist & favorites)
 Personalized recommendations
 Movie ratings & reviews system
 Trailer previews integration
 Multi-language support

📸 Demo

Out Soon

🧠 Key Learnings

Implementing debouncing for performance optimization
Handling asynchronous API calls efficiently
Designing responsive and user-friendly interfaces
Structuring scalable React applications
Managing state and side effects effectively

🌐 Live Demo

out soon

🧑‍💻 Author

Aditya Gupta