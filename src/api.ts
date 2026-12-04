
import type { Pokemon } from "./types";

const API_URL = "https://pokeapi.co/api/v2/pokemon/";

export async function getPokemon(
    name: string
): Promise<Pokemon> {

    const response = await fetch(
        `${API_URL}${encodeURIComponent(name.toLowerCase())}`
    );

    if (!response.ok) {
        throw new Error("Pokemon not found!");
    }

    const pokemon: Pokemon = await response.json();

    return pokemon;
}
