module {
  public type Category = {
    #Spices;
    #Staples;
    #Household;
  };

  public type Product = {
    id : Nat;
    name : Text;
    priceRupees : Nat;
    category : Category;
    description : ?Text;
  };
};
