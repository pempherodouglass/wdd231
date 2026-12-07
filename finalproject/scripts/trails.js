import { getTrailsData } from "./fetchdata.mjs";
import { showTrailModal } from "./modal.mjs";

const cardsContainer = document.querySelector("#trail-cards");
const regionSelect = document.querySelector("#region-select");
const visitMsg = document.querySelector("#visit-msg");

let allTrails = [];

// Local Storage: remember user's last selected region
const savedRegion = localStorage.getItem("preferredRegion") || "All";
regionSelect.value = savedRegion;
if (savedRegion !== "All") {
  visitMsg.textContent = `Showing saved filter: ${savedRegion} Region`;
}

function displayTrails(trailList) {
  cardsContainer.innerHTML = trailList
    .map(
      (trail) => `
      <article class="trail-card">
        <img src="${trail.image}" alt="${trail.name}" width="320" height="210" loading="lazy">
        <h2>${trail.name}</h2>
        <p><strong>Region:</strong> ${trail.region}</p>
        <p><strong>Difficulty:</strong> ${trail.difficulty}</p>
        <p><strong>Distance:</strong> ${trail.distance}</p>
        <p><strong>Elevation:</strong> ${trail.elevation}</p>
        <button class="cta-btn view-btn" data-id="${trail.id}">Trail Details</button>
      </article>
    `
    )
    .join("");

  document.querySelectorAll(".view-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const trailId = Number(btn.dataset.id);
      const selectedTrail = allTrails.find((item) => item.id === trailId);
      if (selectedTrail) {
        showTrailModal(selectedTrail);
      }
    });
  });
}

function filterTrails() {
  const chosen = regionSelect.value;
  localStorage.setItem("preferredRegion", chosen);

  if (chosen === "All") {
    visitMsg.textContent = "";
    displayTrails(allTrails);
  } else {
    visitMsg.textContent = `Showing saved filter: ${chosen} Region`;
    const filtered = allTrails.filter((trail) => trail.region === chosen);
    displayTrails(filtered);
  }
}

async function init() {
  allTrails = await getTrailsData("data/trails.json");
  filterTrails();
}

regionSelect.addEventListener("change", filterTrails);
init();
