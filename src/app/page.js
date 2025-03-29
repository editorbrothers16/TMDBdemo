'use client'; // This is a client component

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [movies, setMovies] = useState(null);
  const API_TOKEN = process.env.NEXT_PUBLIC_TMDB_API_TOKEN; // Replace with your actual API key

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/discover/movie?with_original_language=hi&release_date.gte=2023-05-16&with_origin_country=IN&page=1`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${API_TOKEN}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setMovies(data.results);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, [API_TOKEN]);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Hindi Movies from India</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {movies?movies.map((movie) => (
          <Link href={`/movies/${movie.id}`} key={movie.id} className="block">
            <div className="border rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="w-full h-auto"
              />
              <div className="p-4">
                <h2 className="text-lg font-semibold mb-2">{movie.title}</h2>
                <p className="text-sm">Rating: {movie.vote_average}</p>
              </div>
            </div>
          </Link>
        )):<div>Please use VPN to run this website</div>}
        
      </div>
      <div className="flex items-center justify-center space-x-4 mt-8">
      {/* Page 1 (Highlighted) */}
      <span className="px-4 py-2 bg-blue-500 text-white rounded-md">1</span>

      {/* Page 2 */}
      <Link href="/moviepage/2" className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-md">
        2
      </Link>

      {/* Page 3 */}
      <Link href="/moviepage/3" className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-md">
        3
      </Link>

      {/* Ellipsis (Spacing) */}
      <span className="px-4 py-2">...</span>

      {/* Page 10 */}
      <Link href="/moviepage/20" className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-md">
        20
      </Link>
    </div>
    </div>
  );
}