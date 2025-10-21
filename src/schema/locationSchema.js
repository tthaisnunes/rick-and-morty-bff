import { gql } from "apollo-server";

export const locationSchema = gql`
  type LocationWithCharacterDetails {
    id: ID!
    name: String!
    type: String
    dimension: String
    residents: [Character]
  }

  type Location {
    id: ID!
    name: String!
    type: String
    dimension: String
  }

  extend type Query {
    locations: [Location]
    location(id: ID!): LocationWithCharacterDetails
  }
`;
