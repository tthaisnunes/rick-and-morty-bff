import { getAllEpisodes, getEpisodeById } from "../services/episodeService.js";
import { getCharacterById } from "../services/characterService.js";

export const episodeResolver = {
  Query: {
    episodes: async () => await getAllEpisodes(),
    episode: async (_, { id }) => await getEpisodeById(id),
  },
  EpisodeWithCharacter: {
    characters: async (parent) => {
      if (!parent.characters) return [];
      const ids = parent.characters.map(url => url.split("/").pop());
      return Promise.all(ids.map(getCharacterById));
    },
  },
};
