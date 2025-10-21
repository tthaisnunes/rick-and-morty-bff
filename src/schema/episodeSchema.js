import { gql } from "apollo-server";

export const episodeSchema = gql`
  type EpisodeWithCharacter {
    id: ID!
    name: String!
    air_date: String
    episode: String
    characters: [Character]
  }

  type Episode {
    id: ID
    name: String
    air_date: String
    episode: String
  }

  extend type Query {
    episodes: [Episode]
    episode(id: ID!): EpisodeWithCharacter
  }
`;
