const BASE_URL = "https://striveschool-api.herokuapp.com/api/deezer";

export const searchTracks = async (query, signal) => {
  const response = await fetch(`${BASE_URL}/search?q=${encodeURIComponent(query)}`, { signal });
  if (!response.ok) {
    throw new Error(`Errore ${response.status} nella richiesta`);
  }
  const json = await response.json();
  return (json.data ?? []).filter((track) => track.preview);
};