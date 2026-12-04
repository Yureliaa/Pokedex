
import { getPokemon } from "./api";
import type { Pokemon } from "./types";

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

searchForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const searchTerm = searchInput.value.trim();

    if (!searchTerm) return;

    status.textContent = "Searching...";
    result.hidden = true;

    try {
        const pokemon = await getPokemon(searchTerm);

        displayPokemon(pokemon);

        status.textContent = "";
    } catch (error) {
        status.textContent = error instanceof Error
            ? error.message
            : "Something went wrong.";
    }
});
