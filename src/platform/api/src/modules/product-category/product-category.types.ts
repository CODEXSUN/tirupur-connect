export type ProductCategoryStatus = "active" | "suspended";
export type ProductCategoryInput = { name: string; description: string; imagePath: string };
export type ProductCategoryRecord = ProductCategoryInput & {
  id: number;
  uuid: string;
  status: ProductCategoryStatus;
  createdAt: string;
};
