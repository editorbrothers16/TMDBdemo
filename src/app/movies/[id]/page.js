'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';

export default function Movie() {
  const params = useParams();
  const { id } = params;
  const [movie, setMovie] = useState(null);
  const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setMovie(data);
      } catch (error) {
        console.error('Error fetching movie details:', error);
      }
    };

    fetchMovieDetails();
  }, [id, API_KEY]);

  if (!movie) {
    return <div className="text-center mt-8">Please use VPN to run this website</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="w-full h-auto rounded-lg shadow-md"
          />
        </div>
        <div>
          <h1 className="text-3xl font-bold mb-4">{movie.title}</h1>
          <p className="text-gray-600 mb-4">{movie.overview}</p>
          <p className="mb-2">
            <strong>Release Date:</strong> {movie.release_date}
          </p>
          <p className="mb-2">
            <strong>Rating:</strong> {movie.vote_average}
          </p>
          <p className="mb-2">
            <strong>Runtime:</strong> {movie.runtime} minutes
          </p>
          <div className="flex flex-wrap mb-4">
            {movie.genres.map((genre) => (
              <span
                key={genre.id}
                className="bg-gray-200 text-gray-700 rounded-full px-3 py-1 mr-2 mb-2"
              >
                {genre.name}
              </span>
            ))}
          </div>
          {movie.homepage && (
            <a
              href={movie.homepage}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              Visit Homepage
            </a>
          )}
        </div>
      </div>
    </div>
  );
}