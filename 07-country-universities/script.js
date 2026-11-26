const countryInput = document.getElementById("countryInput");
const searchBtn = document.getElementById("searchBtn");
const messageEl = document.getElementById("message");
const resultsEl = document.getElementById("results");

async function searchUniversities() {
  const country = countryInput.value.trim();
  if (!country) return;

  messageEl.textContent = "Loading...";
  resultsEl.innerHTML = "";

  try {
    const res = await fetch(`http://universities.hipolabs.com/search?country=${encodeURIComponent(country)}`);
    const data = await res.json();

    if (data.length === 0) {
      messageEl.textContent = "No universities found.";
      return;
    }

    messageEl.textContent = `Found ${data.length} universities`;

    data.forEach((uni) => {
      const tr = document.createElement("tr");

      const nameTd = document.createElement("td");
      nameTd.textContent = uni.name;

      const stateTd = document.createElement("td");
      stateTd.textContent = uni["state-province"] || "N/A";

      const webTd = document.createElement("td");
      const link = document.createElement("a");
      link.href = uni.web_pages[0];
      link.textContent = uni.web_pages[0];
      link.target = "_blank";
      webTd.appendChild(link);

      tr.append(nameTd, stateTd, webTd);
      resultsEl.appendChild(tr);
    });
  } catch (err) {
    messageEl.textContent = "Error fetching universities.";
  }
}

searchBtn.addEventListener("click", searchUniversities);
countryInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") searchUniversities();
});
