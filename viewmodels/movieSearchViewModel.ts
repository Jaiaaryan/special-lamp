import { StateFlow } from '../lib/stateFlow';
import { Movie, Genre } from '../models/movie';
import { tmdbService } from '../services/tmdb';

export interface MovieSearchState {
  movies: Movie[];
  genres: Genre[];
  isLoading: boolean;
  error: string | null;
  query: string;
}

export class MovieSearchViewModel {
  private _state = new StateFlow<MovieSearchState>({
    movies: [],
    genres: [],
    isLoading: false,
    error: null,
    query: ''
  });

  public state = this._state;
  private debounceTimeout: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.initialize();
  }

  async initialize() {
    this._state.value = { ...this._state.value, isLoading: true, error: null };
    try {
      const [movieResponse, genreResponse] = await Promise.all([
        tmdbService.getPopularMovies(),
        tmdbService.getGenres()
      ]);
      this._state.value = { 
        ...this._state.value, 
        movies: movieResponse.results, 
        genres: genreResponse.genres,
        isLoading: false 
      };
    } catch {
      this._state.value = { 
        ...this._state.value, 
        isLoading: false, 
        error: 'Failed to initialize' 
      };
    }
  }

  async searchMovies(query: string) {
    this._state.value = { ...this._state.value, query, isLoading: true, error: null };

    if (this.debounceTimeout) {
      clearTimeout(this.debounceTimeout);
    }

    if (!query) {
      this.initialize();
      return;
    }

    this.debounceTimeout = setTimeout(async () => {
      try {
        const response = await tmdbService.searchMovies(query);
        this._state.value = { 
          ...this._state.value, 
          movies: response.results, 
          isLoading: false 
        };
      } catch {
        this._state.value = { 
          ...this._state.value, 
          isLoading: false, 
          error: 'Failed to fetch movies' 
        };
      }
    }, 500);
  }
}

// Hook to use the ViewModel
import { useMemo } from 'react';

export function useMovieSearchViewModel() {
  const viewModel = useMemo(() => new MovieSearchViewModel(), []);
  return viewModel;
}
