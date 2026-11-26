const setupEl = document.getElementById("setup");
const punchlineEl = document.getElementById("punchline");
const jokeBtn = document.getElementById("jokeBtn");

async function fetchJoke() {
  setupEl.textContent = "Loading...";
  punchlineEl.textContent = "";

  try {
    const res = await fetch("https://v2.jokeapi.dev/joke/Any?safe-mode");
    if (!res.ok) throw new Error("API error");
    const data = await res.json();

    if (data.type === "twopart") {
      setupEl.textContent = data.setup;
      punchlineEl.textContent = data.delivery;
    } else {
      setupEl.textContent = data.joke;
    }
  } catch (err) {
    try {
      const res = await fetch("https://icanhazdadjoke.com/", {
        headers: { Accept: "application/json" }
      });
      const data = await res.json();
      setupEl.textContent = data.joke;
    } catch (fallbackErr) {
      setupEl.textContent = "Failed to fetch a joke. Please try again.";
    }
  }
}

jokeBtn.addEventListener("click", fetchJoke);
