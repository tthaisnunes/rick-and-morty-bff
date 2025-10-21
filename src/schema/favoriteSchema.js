import { gql } from "apollo-server";

export const favoriteSchema = gql`
  extend type Query {
    favorites: [Character]
    favorite(id: ID!): Character
  }

  extend type Mutation {
    addFavoriteCharacter(id: ID!): Character
    removeFavoriteCharacter(id: ID!): Boolean
  }
`;
