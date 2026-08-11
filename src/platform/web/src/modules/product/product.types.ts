export type Product = {
  id: number;
  uuid: string;
  subcategoryUuid: string;
  name: string;
  description: string;
  imagePath: string;
  minimumPrice: number;
  maximumPrice: number;
  currency: string;
  minimumOrderQuantity: number;
  unit: string;
  status: "active" | "suspended";
  createdAt: string;
};
export type ProductSave = Omit<Product, "id" | "uuid" | "status" | "createdAt">;
