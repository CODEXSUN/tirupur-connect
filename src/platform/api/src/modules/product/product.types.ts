export type ProductInput = {
  subcategoryUuid: string;
  name: string;
  description: string;
  imagePath: string;
  minimumPrice: number;
  maximumPrice: number;
  currency: string;
  minimumOrderQuantity: number;
  unit: string;
};
export type ProductRecord = ProductInput & {
  id: number;
  uuid: string;
  status: "active" | "suspended";
  createdAt: string;
};
