"use strict";

const JOKES_URL = "https://official-joke-api.appspot.com/random_joke";

function loadJoke() {
  const jokeContainerEl = document.querySelector(".jokes-container");
  jokeContainerEl.innerHTML = "<p>Loading your joke...</p>";
  fetch(JOKES_URL)
    .then((data) => data.json())
    .then((data) => {
      const { setup, punchline } = data;
      jokeContainerEl.innerHTML = `<p id="setup">😀 ${setup}</p><p id="punchline">😆 ${punchline}</p>`;
    })
    .catch((err) => {
      jokeContainerEl.innerHTML = "<p>Sorry! It's on our side 😣</p>";
      console.error(err);
    });
}

const btnEl = document.querySelector(".load-btn");

btnEl.addEventListener("click", () => {
  btnEl.disabled = true;
  loadJoke();
  setTimeout(() => {
    btnEl.disabled = false;
  }, 1000);
});

loadJoke();
