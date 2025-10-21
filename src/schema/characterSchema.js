import { gql } from "apollo-server";

export const characterSchema = gql`
  type CharacterDetails {
    id: ID!
    name: String!
    status: String
    species: String
    type: String
    gender: String
    image: String
    origin: Location
    location: Location
    episode: [Episode]
  }
  
  type Character {
    id: ID!
    name: String!
    status: String
    species: String
    type: String
    gender: String
    image: String
    origin: Location
    location: Location
  }

  extend type Query {
    characters: [Character]
    character(id: ID!): CharacterDetails
  }
`;
