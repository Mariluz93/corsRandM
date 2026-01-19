const searchBtn = document.getElementById("searchBtn");
const resultDiv = document.getElementById("result");

searchBtn.addEventListener("click", () => {
    const name = document.getElementById("characterName").value;
    if (name) {
        fetchCharacter(name);
    }
});

async function fetchCharacter(name) {
    try {
        const response = await fetch(`http://localhost:3000/characters/${name}`);
        if (!response.ok) {
            resultDiv.innerHTML = "<p>Personaje no encontrado</p>";
            return;
        }

        const character = await response.json();

        resultDiv.innerHTML = `
      <h2>${character.name}</h2>
      <img src="${character.image}" alt="${character.name}" width="200">
      <p><strong>Status:</strong> ${character.status}</p>
      <p><strong>Species:</strong> ${character.species}</p>
      <p><strong>Gender:</strong> ${character.gender}</p>
      <p><strong>Origin:</strong> ${character.origin.name}</p>
    `;
    } catch (error) {
        resultDiv.innerHTML = "<p>Error al buscar el personaje</p>";
    }
}