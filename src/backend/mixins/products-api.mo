import Types "../types/products";
import ProductLib "../lib/products";
import List "mo:core/List";

mixin (products : List.List<Types.Product>) {
  public query func getAllProducts() : async [Types.Product] {
    ProductLib.getAllProducts(products);
  };

  public query func getProductsByCategory(category : Types.Category) : async [Types.Product] {
    ProductLib.getProductsByCategory(products, category);
  };
};
