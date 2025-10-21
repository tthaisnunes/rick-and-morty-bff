import { getAllCharacters, getCharacterById } from "../services/characterService.js";
import { getLocationById } from "../services/locationService.js";
import { getEpisodeById } from "../services/episodeService.js";

export const characterResolver = {
  Query: {
    characters: async () => await getAllCharacters(),
    character: async (_, { id }) => await getCharacterById(id),
  },
  Character: {
    origin: async (parent) => parent.origin?.url ? await getLocationById(parent.origin.url.split("/").pop()) : null,
    location: async (parent) => parent.location?.url ? await getLocationById(parent.location.url.split("/").pop()) : null,
  },
  CharacterDetails: {
    origin: async (parent) => parent.origin?.url ? await getLocationById(parent.origin.url.split("/").pop()) : null,
    location: async (parent) => parent.location?.url ? await getLocationById(parent.location.url.split("/").pop()) : null,
    episode: async (parent) => {
      if (!parent.episode) return [];
      const ids = parent.episode.map(ep => ep.split("/").pop());
      return Promise.all(ids.map(getEpisodeById));
    },
  },
};
