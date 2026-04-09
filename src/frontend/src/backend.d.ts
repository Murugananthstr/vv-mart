import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    id: bigint;
    name: string;
    description?: string;
    priceRupees: bigint;
    category: Category;
}
export enum Category {
    Staples = "Staples",
    Household = "Household",
    Spices = "Spices"
}
export interface backendInterface {
    getAllProducts(): Promise<Array<Product>>;
    getProductsByCategory(category: Category): Promise<Array<Product>>;
}
