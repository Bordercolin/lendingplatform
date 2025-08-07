import { categories } from "./Category";

export type Item = {
  id: number;
  name: string;
  description: string;
  price: number;
  available: boolean;
  owner: { documentId: string; username: string };
  username: string;
  categories: categories;
  documentId: string;
  images: [image: { url: string; name: string }];
};
