import React from 'react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  isLoading: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange, isLoading }) => {
  return (
    <div className="relative w-full max-w-2xl">
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
        <svg
          className="h-5 w-5 text-zinc-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>
      <input
        type="text"
        className="block w-full rounded-2xl border-none bg-zinc-100 py-4 pl-12 pr-12 text-zinc-900 focus:bg-white focus:ring-2 focus:ring-blue-500 dark:bg-zinc-800 dark:text-zinc-50 dark:focus:bg-zinc-700"
        placeholder="Search for movies..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {isLoading && (
        <div className="absolute inset-y-0 right-0 flex items-center pr-4">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-zinc-400 border-t-transparent" />
        </div>
      )}
    </div>
  );
};

export default SearchBar;
