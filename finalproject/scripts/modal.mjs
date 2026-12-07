const dialog = document.querySelector("#trail-dialog");
const dialogBody = document.querySelector("#dialog-body");
const closeBtn = document.querySelector("#close-dialog");

closeBtn.addEventListener("click", () => {
  dialog.close();
});

export function showTrailModal(trail) {
  dialogBody.innerHTML = `
    <h2>${trail.name}</h2>
    <p><strong>Region:</strong> ${trail.region}</p>
    <p><strong>Difficulty:</strong> ${trail.difficulty}</p>
    <p><strong>Distance:</strong> ${trail.distance}</p>
    <p><strong>Elevation:</strong> ${trail.elevation}</p>
    <p>${trail.summary}</p>
  `;
  dialog.showModal();
}
