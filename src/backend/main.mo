import Types "types/products";
import ProductLib "lib/products";
import ProductsApi "mixins/products-api";
import List "mo:core/List";

actor {
  let products = List.empty<Types.Product>();

  ProductLib.seedProducts(products);

  include ProductsApi(products);
};
