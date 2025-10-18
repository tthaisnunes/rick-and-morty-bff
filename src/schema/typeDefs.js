import { gql } from "apollo-server";
import { characterSchema } from "./characterSchema.js";
import { locationSchema } from "./locationSchema.js";
import { episodeSchema } from "./episodeSchema.js";

const baseSchema = gql`
  type Query
`;

export const typeDefs = [baseSchema, characterSchema, locationSchema, episodeSchema];
