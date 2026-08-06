export type ProductCategory = {
  id: number;
  uuid: string;
  name: string;
  description: string;
  imagePath: string;
  status: "active" | "suspended";
  createdAt: string;
};
export type ProductCategorySave = Pick<ProductCategory, "name" | "description" | "imagePath">;
