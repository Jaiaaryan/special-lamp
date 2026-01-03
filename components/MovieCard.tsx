import React from 'react';
import Image from 'next/image';
import { Movie, Genre } from '../models/movie';

interface MovieCardProps {
  movie: Movie;
  genres: Genre[];
}

const getRatingColor = (rating: number) => {
  if (rating >= 8) return 'bg-green-500';
  if (rating >= 6) return 'bg-yellow-500';
  return 'bg-orange-500';
};

const MovieCard: React.FC<MovieCardProps> = ({ movie, genres }) => {
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Poster';

  const movieGenres = movie.genre_ids
    .map(id => genres.find(g => g.id === id)?.name)
    .filter(Boolean)
    .slice(0, 2);

  return (
    <div className="group relative overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-zinc-900">
      <div className="relative aspect-[2/3] w-full overflow-hidden">
        <Image
          src={posterUrl}
          alt={movie.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
        />
      </div>
      <div className="p-4">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="line-clamp-1 font-semibold text-zinc-900 dark:text-zinc-50">
            {movie.title}
          </h3>
          <span className={`${getRatingColor(movie.vote_average)} rounded px-1.5 py-0.5 text-xs font-bold text-white`}>
            {movie.vote_average.toFixed(1)}
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
          <span>{movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}</span>
          <span>•</span>
          <span className="line-clamp-1">
            {movieGenres.length > 0 ? movieGenres.join(', ') : 'Movie'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
