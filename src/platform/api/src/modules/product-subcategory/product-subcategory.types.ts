export type ProductSubcategoryInput = {
  categoryUuid: string;
  name: string;
  description: string;
  imagePath: string;
};
export type ProductSubcategoryRecord = ProductSubcategoryInput & {
  id: number;
  uuid: string;
  status: "active" | "suspended";
  createdAt: string;
  productCount: number;
};
