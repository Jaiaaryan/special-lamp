import React from 'react';

const MovieCardShimmer = () => {
  return (
    <div className="animate-pulse overflow-hidden rounded-xl bg-white shadow-md dark:bg-zinc-900">
      <div className="aspect-[2/3] w-full bg-zinc-200 dark:bg-zinc-800" />
      <div className="p-4">
        <div className="mb-2 h-4 w-3/4 rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-3 w-1/2 rounded bg-zinc-200 dark:bg-zinc-800" />
      </div>
    </div>
  );
};

export const MovieListShimmer = () => {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {Array.from({ length: 10 }).map((_, i) => (
        <MovieCardShimmer key={i} />
      ))}
    </div>
  );
};

export default MovieCardShimmer;
