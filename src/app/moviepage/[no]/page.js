'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';

export default function MoviePage() {
  const params = useParams();
  const { no } = params;
  const pageNo = parseInt(no) || 1;
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(10); // Default, update from API
  const API_TOKEN = process.env.NEXT_PUBLIC_TMDB_API_TOKEN;
  const secp= pageNo+1
const thirp= pageNo+2

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/discover/movie?with_original_language=hi&release_date.gte=2023-05-16&with_origin_country=IN&page=${pageNo}`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${API_TOKEN}`,
            },
          }
        );
        if (!response.ok) {
          throw new Error('Failed to fetch movies');
        }
        const data = await response.json();
        setMovies(data.results);
        setTotalPages(data.total_pages || 10); // Update totalPages from API
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [pageNo, API_TOKEN]);

 


  if (loading) {
    return <p className="text-center mt-8">Loading...</p>;
  }

  if (error) {
    return <p className="text-center mt-8 text-red-500">Error: {error}</p>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Movies (Page {pageNo})</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {movies.map((movie) => (
          <div key={movie.id} className="border rounded-md p-4">
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="w-full mb-2"
            />
            <h2 className="text-lg font-semibold">{movie.title}</h2>
            <p className="text-sm">{movie.overview}</p>
          </div>
        ))}
      </div>
      <ul className="flex items-center justify-center space-x-2 mt-4">
      {pageNo < 18 ? (
        <>
          <li className="page-item">
            <Link className="px-3 py-2 bg-gray-200 hover:bg-gray-300 rounded-md" href={`/moviepage/${pageNo}`}>
              {pageNo}
            </Link>
          </li>
          <li className="page-item">
            <Link className="px-3 py-2 bg-gray-200 hover:bg-gray-300 rounded-md" href={`/moviepage/${secp}`}>
              {secp}
            </Link>
          </li>
          <li className="page-item">
            <Link className="px-3 py-2 bg-gray-200 hover:bg-gray-300 rounded-md" href={`/moviepage/${thirp}`}>
              {thirp}
            </Link>
          </li>
          <li className="page-item">
            <span className="px-3 py-2">...</span>
          </li>
        </>
      ) : (
        <>
          <li className="page-item">
            <Link className="px-3 py-2 bg-gray-200 hover:bg-gray-300 rounded-md" href="/moviepage/18">
              18
            </Link>
          </li>
          <li className="page-item">
            <Link className="px-3 py-2 bg-gray-200 hover:bg-gray-300 rounded-md" href="/moviepage/19">
              19
            </Link>
          </li>
          <li className="page-item">
            <Link className="px-3 py-2 bg-gray-200 hover:bg-gray-300 rounded-md" href="/moviepage/20">
              20
            </Link>
          </li>
        </>
      )}

      {pageNo < 18 && (
        <li className="page-item">
          <Link className="px-3 py-2 bg-gray-200 hover:bg-gray-300 rounded-md" href="/moviepage/20">
            20
          </Link>
        </li>
      )}
    </ul>
    </div>
  );
}