import { gql } from "apollo-server";

export const locationSchema = gql`
  type Location {
    id: ID!
    name: String!
    type: String
    dimension: String
    residents: [Character]
  }

  extend type Query {
    locations: [Location]
    location(id: ID!): Location
  }
`;
