const statsList = document.getElementById("stats");
const input = document.getElementById("pokemonInput");
const btn = document.getElementById("buscarBtn");
const audioEl = document.getElementById('ruido');
const sourceEl = audioEl.querySelector('source');
const spriteFront = document.getElementById("sprite-front");
const nameEl = document.getElementById("pokemon-name");

const limpiar = () => {
    statsList.innerHTML = "";
    if (nameEl) nameEl.textContent = "";
    if (spriteFront) spriteFront.src = "";
    if (audioEl) {
        const sourceEl = audioEl.querySelector('source');
        if (sourceEl) sourceEl.src = '';
        audioEl.removeAttribute('src');
        audioEl.load();
    }
};

btn.addEventListener("click", () => {
    const pokemon = input.value.trim().toLowerCase();
    limpiar();
    if (!pokemon) return;

    fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`)
        .then((response) => {
            if (!response.ok) {
                throw new Error("Pokémon no encontrado");
            }
            return response.json();
        })
        .then((data) => {
            // Name
            if (nameEl) nameEl.textContent = data.name.toUpperCase() || '';

            // Stats
            if (Array.isArray(data.stats)) {
                data.stats.forEach((stat) => {
                    const statLi = document.createElement("li");
                    statLi.textContent = `${stat.stat.name}: ${stat.base_stat}`;
                    statsList.appendChild(statLi);
                });
            }

            // Front sprite
            if (spriteFront) spriteFront.src = (data.sprites && data.sprites.front_default) ? data.sprites.front_default : '';

            // Audio (cries)
            const criesUrl = data.cries.latest
            if (data.cries.latest) {
                if (sourceEl) {
                    sourceEl.src = criesUrl;
                    sourceEl.type = criesUrl.toLowerCase().endsWith('.ogg') ? 'audio/ogg' : 'audio/mpeg';
                    audioEl.load();
                } else {
                    audioEl.src = criesUrl;
                    audioEl.load();
                }
                console.log('Audio cargado:', criesUrl);
            } else {
                if (sourceEl) sourceEl.src = '';
                if (audioEl) {
                    audioEl.removeAttribute('src');
                    audioEl.load();
                }
            }

        })
        .catch((error) => console.error("Error al obtener los datos:", error));
});
