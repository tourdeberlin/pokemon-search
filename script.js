const searchPokemonForm = document.querySelector(".pokemon-form");
const searchPokemonInput = document.querySelector(".pokemon-input");
const resultElement = document.querySelector(".result");

const url = "https://pokeapi.co/api/v2/pokemon/";

searchPokemonForm.addEventListener("submit", (event) => {
  event.preventDefault();
  resultElement.innerHTML = '';

  const trimedValue = searchPokemonInput.value.trim().toLowerCase();
  console.log(trimedValue);

  fetch(`https://pokeapi.co/api/v2/pokemon/${trimedValue}`)
    .then((response) => {
      if (!response.ok) {
        const errorMessage =
          response.status === 404
            ? "Ошибка загрузки покемона"
            : "Что-то пошло не так";
        throw new Error(errorMessage);
      }
      return response.json();
    })
    .then((pokemon) => {
      console.log(pokemon);
      renderPokemonInfo(pokemon);
    })
    .catch((err) => {
      resultElement.innerHTML = `<div class="error-message">${err.message}</div>`;
    });
});

function renderPokemonInfo(pokemon) {
  const { name, weight, height, id, sprites, tyoes } = pokemon;
  const container = document.createElement("div");
  container.classList.add("pokemon__container");
  resultElement.append(container);
  container.innerHTML = `
    <p class="pokemon__name">${name}</p>
    <img src="${sprites.front_default}" class="pokemon__img"/>
    <p class="pokemon__info">Характеристики</p>
    <p><span class="pokemon__weight">Вес:</span> ${weight / 10} кг</p>
    <p><span class="pokemon__height">Рост:</span> ${height / 10} м</p>
    <p><span class="pokemon__height">ID:</span> ${id} </p>
  `;
}