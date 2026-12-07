
import { getPokemon } from "./api";
import type { Pokemon } from "./types";


interface PokemonListResponse {
    results: {
        name: string;
        url: string;
    }[];
}

const searchForm = document.querySelector<HTMLFormElement>(
    "#search-form"
)!;

const searchInput = document.querySelector<HTMLInputElement>(
    "#pokemon-search"
)!;

const status = document.querySelector<HTMLParagraphElement>(
    "#status"
)!;

const pokemonList = document.querySelector<HTMLDivElement>(
    "#pokemon-list"
)!;

const result = document.querySelector<HTMLDivElement>(
    "#pokemon-result"
)!;

function displayPokemon(pokemon: Pokemon): void {
    result.hidden = false;

    document.querySelector("#pokemon-name")!.textContent =
        pokemon.name.toUpperCase();

    const image = document.querySelector<HTMLImageElement>(
        "#pokemon-image"
    )!;

    image.src =
        pokemon.sprites.other["official-artwork"].front_default ??
        pokemon.sprites.front_default ??
        "";

    document.querySelector("#pokemon-id")!.textContent =
        `Pokedex Number: #${pokemon.id}`;

    document.querySelector("#pokemon-types")!.textContent =
        `Types: ${pokemon.types.map(t => t.type.name).join(", ")}`;

    document.querySelector("#pokemon-height")!.textContent =
        `Height: ${pokemon.height / 10} m`;

    document.querySelector("#pokemon-weight")!.textContent =
        `Weight: ${pokemon.weight / 10} kg`;

    document.querySelector("#pokemon-abilities")!.textContent =
        `Abilities: ${pokemon.abilities
            .map(a => a.ability.name)
            .join(", ")}`;

    const stats = document.querySelector<HTMLUListElement>(
        "#pokemon-stats"
    )!;

    stats.replaceChildren();

    pokemon.stats.forEach(stat => {
        const li = document.createElement("li");

        li.textContent =
            `${stat.stat.name}: ${stat.base_stat}`;

        stats.appendChild(li);
    });
}

async function showPokemon(name: string): Promise<void> {
    status.textContent = "Searching...";
    result.hidden = true;

    try {
        const pokemon = await getPokemon(name);
        displayPokemon(pokemon);
        status.textContent = "";
        window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
        status.textContent = error instanceof Error
            ? error.message
            : "Something went wrong.";
    }
}

async function loadPokemonList(): Promise<void> {
    status.textContent = "Loading Pokémon...";

    try {
        const response = await fetch(
            "https://pokeapi.co/api/v2/pokemon?limit=1025"
        );
        if (!response.ok) {
            throw new Error("Could not load the Pokémon list.");
        }

        const data = await response.json() as PokemonListResponse;

        data.results.forEach((pokemon) => {
            const id = pokemon.url.split("/").filter(Boolean).pop();
            const card = document.createElement("button");
            card.type = "button";
            card.className = "pokemon-card";

            const image = document.createElement("img");
            image.src =
                `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
            image.alt = pokemon.name;
            image.loading = "lazy";

            const name = document.createElement("span");
            name.textContent = pokemon.name;

            card.append(image, name);
            card.addEventListener("click", () => {
                void showPokemon(pokemon.name);
            });

            pokemonList.append(card);
        });

        status.textContent = "";
    } catch (error) {
        status.textContent = error instanceof Error
            ? error.message
            : "Could not load the Pokémon list.";
    }
}

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const searchTerm = searchInput.value.trim();
    if (searchTerm) {
        void showPokemon(searchTerm);
    }
});

void loadPokemonList();
