const typeDefs = `#graphql
  type Product {
    id: ID!
    name: String
    image: String
    description: String
    price: Float
    quantity: Int
    onStock: Boolean
    categoryId: ID
    category: Category
    reviews: [Review]
    averageRating: Float
  }

  type Category {
    id: ID!
    name: String
    products: [Product]
  }

  type Review {
    id: ID!
    productId: ID!
    rating: Int
    comment: String
    reviewer: String
    }

  type Query {
    products: [Product]
    product(productId: ID!): Product

    categories: [Category]
    category(categoryId: ID!): Category
  }
`;

export default typeDefs;
