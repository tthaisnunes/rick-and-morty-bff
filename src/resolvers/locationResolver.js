import { getAllLocations, getLocationById } from "../services/locationService.js";
import { getCharacterById } from "../services/characterService.js";

export const locationResolver = {
  Query: {
    locations: async () => await getAllLocations(),
    location: async (_, { id }) => await getLocationById(id),
  },
  LocationWithCharacterDetails: {
    residents: async (parent) => {
      if (!parent.residents) return [];
      const ids = parent.residents.map(url => url.split("/").pop());
      return Promise.all(ids.map(getCharacterById));
    },
  },
};
