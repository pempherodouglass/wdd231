const params = new URLSearchParams(window.location.search);
const resultsBox = document.querySelector("#form-results");

resultsBox.innerHTML = `
  <p><strong>Name:</strong> ${params.get("fullname") || "Not provided"}</p>
  <p><strong>Email:</strong> ${params.get("email") || "Not provided"}</p>
  <p><strong>Region:</strong> ${params.get("region") || "Not provided"}</p>
  <p><strong>Experience:</strong> ${params.get("experience") || "Not provided"}</p>
  <p><strong>Target Date:</strong> ${params.get("hikedate") || "Not provided"}</p>
  <p><strong>Notes:</strong> ${params.get("notes") || "None"}</p>
`;
