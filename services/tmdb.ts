import { MovieResponse, GenreResponse, Movie } from '../models/movie';

const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY || 'YOUR_TMDB_API_KEY';
const BASE_URL = 'https://api.themoviedb.org/3';

const MOCK_MOVIES: Movie[] = [
  {
    id: 1,
    title: "Interstellar",
    overview: "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.",
    poster_path: "/gEU2QniE6E77NI6lCU6MxlvWi7u.jpg",
    backdrop_path: "/rAiSYpX6ujsMga2rjLpIl1lh9m4.jpg",
    vote_average: 8.4,
    release_date: "2014-11-05",
    genre_ids: [12, 18, 878]
  },
  {
    id: 2,
    title: "Inception",
    overview: "Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets is offered a chance to regain his old life as payment for a task considered to be impossible: \"inception\", the implantation of another person's idea into a target's subconscious.",
    poster_path: "/edv3bs1UvYpSrzS31LfyO8STLc.jpg",
    backdrop_path: "/s3Tqr9Eg6OAtq7VmqJphfSHMNIu.jpg",
    vote_average: 8.3,
    release_date: "2010-07-15",
    genre_ids: [28, 878, 12]
  },
  {
    id: 3,
    title: "The Dark Knight",
    overview: "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets. The partnership proves to be effective, but they soon find themselves prey to a reign of chaos unleashed by a rising criminal mastermind known to the terrified citizens of Gotham as the Joker.",
    poster_path: "/qJ2tW6ixuS6qPbuHjBaseicpSfs.jpg",
    backdrop_path: "/nMK9nc0XN7L6LIBHZa9pSjFBozP.jpg",
    vote_average: 8.5,
    release_date: "2008-07-16",
    genre_ids: [18, 28, 80, 53]
  },
  {
    id: 4,
    title: "The Godfather",
    overview: "Spanning the years 1945 to 1955, a chronicle of the fictional Italian-American Corleone crime family. When organized crime family patriarch, Vito Corleone barely survives an attempt on his life, his youngest son, Michael steps in to take care of the would-be killers, launching a campaign of bloody revenge.",
    poster_path: "/3bhkrj58Vtu7enPjY9AgmnyhfRO.jpg",
    backdrop_path: "/tmU7GeKVZ2pSKiZ6048O3tHSTqv.jpg",
    vote_average: 8.7,
    release_date: "1972-03-14",
    genre_ids: [18, 80]
  },
  {
    id: 5,
    title: "Pulp Fiction",
    overview: "A burger-loving hitman, his philosophical partner, a drug-addled gangster's moll and a washed-up boxer converge in this sprawling, comedic crime caper. Their adventures unfurl in three stories that ingeniously trip back and forth in time.",
    poster_path: "/d5iIl9h9mNpztY9YnY79uOOUojB.jpg",
    backdrop_path: "/sua730vR7Xm3sx36ocC9pSToYpD.jpg",
    vote_average: 8.2,
    release_date: "1994-09-10",
    genre_ids: [53, 80]
  }
];

export const tmdbService = {
  async searchMovies(query: string): Promise<MovieResponse> {
    if (!query) return { page: 1, results: [], total_pages: 0, total_results: 0 };
    
    if (API_KEY === 'YOUR_TMDB_API_KEY') {
      const results = MOCK_MOVIES.filter(m => m.title.toLowerCase().includes(query.toLowerCase()));
      return { page: 1, results, total_pages: 1, total_results: results.length };
    }

    const response = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch movies');
    }
    
    return response.json();
  },

  async getPopularMovies(): Promise<MovieResponse> {
    if (API_KEY === 'YOUR_TMDB_API_KEY') {
      return { page: 1, results: MOCK_MOVIES, total_pages: 1, total_results: MOCK_MOVIES.length };
    }

    const response = await fetch(
      `${BASE_URL}/movie/popular?api_key=${API_KEY}`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch popular movies');
    }
    
    return response.json();
  },

  async getGenres(): Promise<GenreResponse> {
    if (API_KEY === 'YOUR_TMDB_API_KEY') {
      return { 
        genres: [
          { id: 12, name: "Adventure" },
          { id: 18, name: "Drama" },
          { id: 878, name: "Sci-Fi" },
          { id: 28, name: "Action" },
          { id: 80, name: "Crime" },
          { id: 53, name: "Thriller" }
        ] 
      };
    }

    const response = await fetch(
      `${BASE_URL}/genre/movie/list?api_key=${API_KEY}`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch genres');
    }
    
    return response.json();
  }
};
