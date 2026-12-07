export async function getTrailsData(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const data = await response.json();
    return data.trails;
  } catch (error) {
    console.error("Failed to load trail data:", error);
    return [];
  }
}
