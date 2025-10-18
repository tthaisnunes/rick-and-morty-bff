import { fetcher } from "../utils/fetcher.js";

export const getAllLocations = async () => {
  const res = await fetcher(`location`);
  return res.results;
};

export const getLocationById = async (id) => {
  return await fetcher(`location/${id}`);
};
