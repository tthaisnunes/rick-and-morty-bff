import { gql } from "apollo-server";

export const episodeSchema = gql`
  type Episode {
    id: ID!
    name: String!
    air_date: String
    episode: String
    characters: [Character]
  }

  extend type Query {
    episodes: [Episode]
    episode(id: ID!): Episode
  }
`;
