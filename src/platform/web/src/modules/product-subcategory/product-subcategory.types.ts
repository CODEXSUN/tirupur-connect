export type ProductSubcategory = {
  id: number;
  uuid: string;
  categoryUuid: string;
  name: string;
  description: string;
  imagePath: string;
  status: "active" | "suspended";
  createdAt: string;
  productCount: number;
};
export type ProductSubcategorySave = Pick<
  ProductSubcategory,
  "categoryUuid" | "name" | "description" | "imagePath"
>;
