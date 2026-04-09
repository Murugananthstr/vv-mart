import Types "../types/products";
import List "mo:core/List";

module {
  public type Product = Types.Product;
  public type Category = Types.Category;

  public func getAllProducts(products : List.List<Product>) : [Product] {
    products.toArray();
  };

  public func getProductsByCategory(products : List.List<Product>, category : Category) : [Product] {
    products.filter(func(p) { p.category == category }).toArray();
  };

  public func seedProducts(products : List.List<Product>) {
    let seed : [Product] = [
      // Spices
      { id = 1; name = "Turmeric Powder 1kg"; priceRupees = 100; category = #Spices; description = ?("Premium quality turmeric powder") },
      { id = 2; name = "Ginger Powder 1kg"; priceRupees = 100; category = #Spices; description = ?("Fresh ground ginger powder") },
      // Staples
      { id = 3; name = "Rice 5kg"; priceRupees = 250; category = #Staples; description = ?("Premium basmati rice") },
      { id = 4; name = "Dal 1kg"; priceRupees = 120; category = #Staples; description = ?("Toor dal") },
      { id = 5; name = "Sunflower Oil 1L"; priceRupees = 180; category = #Staples; description = ?("Refined sunflower cooking oil") },
      { id = 6; name = "Tea 500g"; priceRupees = 150; category = #Staples; description = ?("Assam blend tea") },
      { id = 7; name = "Sugar 1kg"; priceRupees = 50; category = #Staples; description = ?("White refined sugar") },
      { id = 8; name = "Salt 1kg"; priceRupees = 25; category = #Staples; description = ?("Iodized table salt") },
      { id = 9; name = "Wheat Flour 1kg"; priceRupees = 45; category = #Staples; description = ?("Whole wheat atta") },
      // Household
      { id = 10; name = "Soap 100g"; priceRupees = 40; category = #Household; description = ?("Bathing soap") },
      { id = 11; name = "Washing Powder 1kg"; priceRupees = 90; category = #Household; description = ?("Detergent washing powder") },
      { id = 12; name = "Floor Cleaner 500ml"; priceRupees = 75; category = #Household; description = ?("Disinfectant floor cleaner") },
    ];
    for (p in seed.vals()) {
      products.add(p);
    };
  };
};
