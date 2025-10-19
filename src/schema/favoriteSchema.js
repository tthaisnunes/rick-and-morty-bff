import { gql } from "apollo-server";

export const favoriteSchema = gql`
  type Character {
    id: ID!
    name: String
    status: String
    species: String
    type: String
    gender: String
    image: String
    origin: Location
    location: Location
    episode: [Episode]
  }

  type Location {
    name: String
    url: String
  }

  type Episode {
    id: ID
    name: String
    episode: String
  }

  extend type Query {
    favorites: [Character]
    favorite(id: ID!): Character
  }

  extend type Mutation {
    addFavoriteCharacter(id: ID!): Character
    removeFavoriteCharacter(id: ID!): Boolean
  }
`;
