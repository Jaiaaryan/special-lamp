'use client';

import React from 'react';
import Image from 'next/image';
import { useMovieSearchViewModel } from '../viewmodels/movieSearchViewModel';
import { useStateFlow } from '../lib/stateFlow';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import { MovieListShimmer } from '../components/Shimmer';
import BottomNav from '../components/BottomNav';

export default function Home() {
  const viewModel = useMovieSearchViewModel();
  const state = useStateFlow(viewModel.state);

  return (
    <div className="min-h-screen bg-white pb-24 transition-colors duration-300 dark:bg-black">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 px-4 py-4 backdrop-blur-lg dark:bg-black/80">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                Discovery
              </h1>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Find your favorite movies
              </p>
            </div>
            <div className="relative h-10 w-10 overflow-hidden rounded-full bg-zinc-200 ring-2 ring-zinc-100 dark:bg-zinc-800 dark:ring-zinc-900">
              <Image
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
                alt="Profile"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <SearchBar
            value={state.query}
            onChange={(val) => viewModel.searchMovies(val)}
            isLoading={state.isLoading && state.movies.length > 0}
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8">
        {state.error && (
          <div className="mb-8 rounded-2xl bg-red-50 p-4 text-red-600 dark:bg-red-900/20 dark:text-red-400">
            <div className="flex items-center gap-2">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-medium">{state.error}</span>
            </div>
          </div>
        )}

        {state.isLoading && state.movies.length === 0 ? (
          <MovieListShimmer />
        ) : (
          <>
            <h2 className="mb-6 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              {state.query ? `Results for "${state.query}"` : 'Popular Movies'}
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {state.movies.map((movie) => (
                <MovieCard 
                  key={`${movie.id}-${movie.title}`} 
                  movie={movie} 
                  genres={state.genres}
                />
              ))}
            </div>
            {state.movies.length === 0 && !state.isLoading && (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="mb-4 text-6xl">🔍</div>
                <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                  No movies found
                </h3>
                <p className="mt-2 text-zinc-500 dark:text-zinc-400">
                  Try searching for something else
                </p>
              </div>
            )}
          </>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
