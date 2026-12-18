const BASE_URL = "https://striveschool-api.herokuapp.com/api/deezer";

export const searchTracks = async (query) => {
  const response = await fetch(`${BASE_URL}/search?q=${encodeURIComponent(query)}`);
  if (!response.ok) {
    throw new Error(`Errore ${response.status} nella richiesta`);
  }
  const json = await response.json();
  return json.data ?? [];
};