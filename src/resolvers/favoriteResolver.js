import fs from "fs";
import path from "path";
import { getCharacterById } from "../services/characterService.js";

const favoritesPath = path.resolve("src/data/favorites.json");

function readFavorites() {
  if (!fs.existsSync(favoritesPath)) return [];
  return JSON.parse(fs.readFileSync(favoritesPath, "utf-8"));
}

function writeFavorites(data) {
  fs.writeFileSync(favoritesPath, JSON.stringify(data, null, 2));
}

export const favoriteResolver = {
  Query: {
    favorites: () => {
      return readFavorites();
    },
    favorite: (_, { id }) => {
      const favorites = readFavorites();
      return favorites.find((char) => char.id === Number(id));
    },
  },

  Mutation: {
    addFavoriteCharacter: async (_, { id }) => {
      const favorites = readFavorites();
      const exists = favorites.find((char) => char.id === Number(id));
      if (exists) return exists;

      const character = await getCharacterById(id);
      favorites.push(character);
      writeFavorites(favorites);
      return character;
    },

    removeFavoriteCharacter: (_, { id }) => {
      const favorites = readFavorites();
      const index = favorites.findIndex((char) => char.id === Number(id));
      if (index === -1) return false;

      favorites.splice(index, 1);
      writeFavorites(favorites);
      return true;
    },
  },
};
