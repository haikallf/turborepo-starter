"use client";

import { usePokemonListViewModel } from "./usePokemonListViewModel";

export default function PokemonListPage() {
  const { pokemonList, loading, error } = usePokemonListViewModel();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-900 text-white">
        <p className="text-xl">Loading Pokémon...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-900 text-white">
        <p className="text-xl text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-400">Pokémon List</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {pokemonList.map((pokemon) => (
          <div key={pokemon.name} className="bg-gray-800 p-4 rounded-lg shadow-md hover:bg-gray-700 transition">
            <h2 className="text-xl font-semibold capitalize text-center">{pokemon.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}
