import { useState, useEffect } from 'react';
import { GetPokemonList, Pokemon, ApiConfiguration, ApiVersion } from '@repo/core';

export const usePokemonListViewModel = () => {
    const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPokemon = async () => {
        try {
            const useCase = new GetPokemonList();
            const result = await useCase.execute();
            setPokemonList(result);
        } catch (err) {
            setError('Failed to fetch pokemon list');
        } finally {
            setLoading(false);
        }
        };

        fetchPokemon();
    }, []);

    return { pokemonList, loading, error };
};
