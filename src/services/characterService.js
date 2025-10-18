import { fetcher } from "../utils/fetcher.js";

export const getAllCharacters = async () => {
  const res = await fetcher(`character`);
  return res.results;
};

export const getCharacterById = async (id) => {
  return await fetcher(`character/${id}`);
};
