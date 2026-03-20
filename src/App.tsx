import React, { useEffect, useState } from 'react'
import SearchBar from './components/SearchBar'
import Spinner from './components/Spinner';
import MovieCard from './components/MovieCard';
import { useDebounce } from 'react-use';
import { Client } from 'appwrite';

type Movie = {
  id: number;
  title: string;
  poster_path: string;
  vote_average: number;
};

const App = () => {

  const [search, setsearch] = useState("")
  const [errorMessage, setErrorMessage] = useState('');
  const [movies, setMovies] = useState([])
  const [isLoading, setIsLoading] = useState(false);
  const [debouncedSearchTerm, setdebouncedSearchTerm] = useState('')

  useDebounce(() => setdebouncedSearchTerm(search), 500, [search])

  const API_BASE_URL = "https://api.themoviedb.org/3";

  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

  const API_OPTIONS = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${API_KEY}`
    }
  }

  const fetchMovies = async (query = '') => {
    setIsLoading(true);
    setErrorMessage('');
    try {
      const endpoint = query ?
        `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}` :
        `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`
        ;

      const response = await fetch(endpoint, API_OPTIONS);

      if (!response.ok) {
        throw new Error(`Videos could not be fetched. Try again later.`)
      }

      const data = await response.json();

      setMovies(data.results);

    } catch (error) {
      console.error(`Error fetching movies: ${error}`);
      setErrorMessage('Error fetching movies. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchMovies(debouncedSearchTerm);
  }, [debouncedSearchTerm])

  return (
    <main>
      <div className='pattern' />

      <div className='wrapper'>
        <header>
          <img src='./poster.png' alt='Poster' />

          <h1>
            <span className='text-gradient'>Find Movies</span>
            You'll Enjoy without the Hassle
          </h1>

          <SearchBar search={search} setSearch={setsearch} />
        </header>

        <section className='all-movies'>
          <h2 className='mt-[40px]'> All Movies </h2>

          {isLoading ? (
            <Spinner />
          ) : errorMessage ? (
            <p className='text-red-500'>{errorMessage}</p>
          ) : (
            <ul>
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  )
}

export default App