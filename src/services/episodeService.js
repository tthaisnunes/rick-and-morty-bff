import { fetcher } from "../utils/fetcher.js";

export const getAllEpisodes = async () => {
  const res = await fetcher(`episode`);
  return res.results;
};

export const getEpisodeById = async (id) => {
  return await fetcher(`/episode/${id}`);
};
