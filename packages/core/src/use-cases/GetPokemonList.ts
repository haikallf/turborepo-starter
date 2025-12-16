import { ApiConfiguration, ApiVersion, HttpMethod } from '../api-config';
import { Pokemon } from '../entities/Pokemon';

export interface GetPokemonListUseCase {
  execute(): Promise<Pokemon[]>;
}

export class GetPokemonList implements GetPokemonListUseCase {
  private config: ApiConfiguration;

  constructor() {
    this.config = new ApiConfiguration({
      version: ApiVersion.V2,
      baseUrl: 'https://pokeapi.co/api',
    });
  }

  async execute(): Promise<Pokemon[]> {
    const url = `${this.config.baseUrl}/${this.config.version}/pokemon?limit=20`;
    const response = await fetch(url, {
      method: HttpMethod.GET,
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch pokemon list: ${response.statusText}`);
    }

    const data = await response.json();
    return data.results;
  }
}
