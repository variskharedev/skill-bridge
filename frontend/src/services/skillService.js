const API_URL = import.meta.env.VITE_API_URL;

export async function getSkills(signal) {
  const response = await fetch(`${API_URL}/skills`, { signal });

  if (!response.ok) {
    throw new Error("Unable to fetch skills");
  }

  const result = await response.json();

  return result.data;
}
