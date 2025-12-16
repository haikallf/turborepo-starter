import { useState, useEffect } from 'react';
import { GetPokemonList, Pokemon, ApiConfiguration, ApiVersion } from '@repo/core';

export const usePokemonListViewModel = () => {
    const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPokemon = async () => {
        try {
            const config = new ApiConfiguration({
                baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || '',
                version: ApiVersion.V2,
            });
            console.log(`>>> ${process.env.NEXT_PUBLIC_API_BASE_URL}`);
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
