const jokeEl = document.getElementById("joke");
const jokeBtn = document.getElementById("joke-btn");

async function getJoke() {
  try {
    const res = await fetch("https://v2.jokeapi.dev/joke/Any");
    const data = await res.json();

    if (data.type === "single") {
      jokeEl.textContent = data.joke;
    } else {
      jokeEl.textContent = `${data.setup} - ${data.delivery}`;
    }
  } catch (error) {
    jokeEl.textContent = "❌ Failed to fetch joke. Please try again.";
  }
}

jokeBtn.addEventListener("click", getJoke);
