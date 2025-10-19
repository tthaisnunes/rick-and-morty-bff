import { characterResolver } from "./characterResolver.js";
import { locationResolver } from "./locationResolver.js";
import { episodeResolver } from "./episodeResolver.js";
import { favoriteResolver } from "./favoriteResolver.js";

export const resolvers = [characterResolver, locationResolver, episodeResolver, favoriteResolver];
