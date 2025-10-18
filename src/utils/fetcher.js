import fetch from "node-fetch";
const BASE_URL = "https://rickandmortyapi.com/api";

/**
 * Generic fetch function for the Rick and Morty API
 * @param {string} endpoint - e.g. "character" or "episode/1"
 * @returns {Promise<any>}
 */
export const fetcher = async (endpoint) => {
  try {
    const res = await fetch(`${BASE_URL}/${endpoint}`);
    if (!res.ok) {
      throw new Error(`API Error: ${res.status} ${res.statusText}`);
    }
    console.log(`success API call: ${BASE_URL}/${endpoint}`);
    const data = await res.json();
    return data;
  } catch (error) {
    console.error(`Failed to fetch ${endpoint}:`, error.message);
    throw error;
  }
};
