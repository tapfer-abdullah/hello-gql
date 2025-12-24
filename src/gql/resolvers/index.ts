import categories from "../../db/category.js";
import products from "../../db/products.js";
import reviews from "../../db/reviews.js";

const resolvers = {
  Query: {
    products: () => products,
    product: (parent: any, args: { productId: string }, context: any) => {
      return products.find((pd) => pd.id === args.productId);
    },

    categories: () => categories,
    category: (parent: any, args: { categoryId: string }, context: any) => {
      return categories.find((cat) => cat.id === args.categoryId);
    },
  },

  Product: {
    category: (parent: any, args: any, context: any) => {
      return categories.find((cat) => cat.id === parent.categoryId);
    },

    reviews: (parent: any, args: any, context: any) => {
      return reviews.filter((rev) => rev.productId === parent.id);
    },

    averageRating: (parent: any, args: any, context: any) => {
      const productReviews = reviews.filter(
        (rev) => rev.productId === parent.id
      );
      if (productReviews.length === 0) return 0;
      const totalRating = productReviews.reduce(
        (sum, rev) => sum + rev.rating,
        0
      );
      return totalRating / productReviews.length;
    },
  },

  Category: {
    products: (parent: any, args: any, context: any) => {
      return products.filter((prod) => prod.categoryId === parent.id);
    },
  },
};

export default resolvers;
