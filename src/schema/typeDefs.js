import { gql } from "apollo-server";
import { characterSchema } from "./characterSchema.js";
import { locationSchema } from "./locationSchema.js";
import { episodeSchema } from "./episodeSchema.js";
import { favoriteSchema } from './favoriteSchema.js';

const baseSchema = gql`
  type Query
  type Mutation
`;

export const typeDefs = [baseSchema, characterSchema, locationSchema, episodeSchema, favoriteSchema];
