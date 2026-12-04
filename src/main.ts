
interface Pokemon {
    id: number;
    name: string;
    height: number;
    weight: number;
    abilities: {
        ability: {
            name: string;
        };
        is_hidden: boolean;
    }[];
    types: {
        type: {
            name: string;
        };
    }[];
    stats: {
        base_stat: number;
        stat: {
            name: string;
        };
    }[];
    sprites: {
        front_default: string | null;
        other: {
            "official-artwork": {
                front_default: string | null;
            };
        };
    };
}

// HTML elements
const searchForm = document.querySelector<HTMLFormElement>(
    "#search-form"
)!;

const searchInput = document.querySelector<HTMLInputElement>(
    "#pokemon-search"
)!;

const status = document.querySelector<HTMLParagraphElement>(
    "#status"
)!;

const result = document.querySelector<HTMLDivElement>(
    "#pokemon-result"
)!;

// Search for a Pokemon
async function searchPokemon(name: string): Promise<void> {
    status.textContent = "Searching...";
    result.hidden = true;

    try {
        const response = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(name)}`
        );

        if (!response.ok) {
            throw new Error("Pokemon not found!");
        }

        const pokemon: Pokemon = await response.json();

        displayPokemon(pokemon);

        status.textContent = "";

    } catch (error) {
        status.textContent = error instanceof Error
            ? error.message
            : "Something went wrong.";
    }
}

// Display Pokemon information
function displayPokemon(pokemon: Pokemon): void {
    result.hidden = false;

    const name = document.querySelector("#pokemon-name")!;
    const image = document.querySelector<HTMLImageElement>(
        "#pokemon-image"
    )!;
    const id = document.querySelector("#pokemon-id")!;
    const types = document.querySelector("#pokemon-types")!;
    const height = document.querySelector("#pokemon-height")!;
    const weight = document.querySelector("#pokemon-weight")!;
    const abilities = document.querySelector("#pokemon-abilities")!;
    const stats = document.querySelector("#pokemon-stats")!;

    name.textContent = pokemon.name.toUpperCase();

    image.src =
        pokemon.sprites.other["official-artwork"].front_default ??
        pokemon.sprites.front_default ??
        "";

    id.textContent = `Pokedex Number: #${pokemon.id}`;

    types.textContent = `Types: ${
        pokemon.types.map(t => t.type.name).join(", ")
    }`;

    height.textContent = `Height: ${pokemon.height / 10} m`;

    weight.textContent = `Weight: ${pokemon.weight / 10} kg`;

    abilities.textContent = `Abilities: ${
        pokemon.abilities
            .map(a => a.ability.name + (a.is_hidden ? " (Hidden)" : ""))
            .join(", ")
    }`;

    stats.innerHTML = "";

    pokemon.stats.forEach(stat => {
        const li = document.createElement("li");

        li.textContent =
            `${stat.stat.name}: ${stat.base_stat}`;

        stats.appendChild(li);
    });
}

// Handle search form submission
searchForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const pokemonName = searchInput.value.trim().toLowerCase();

    if (pokemonName) {
        searchPokemon(pokemonName);
    }
});
