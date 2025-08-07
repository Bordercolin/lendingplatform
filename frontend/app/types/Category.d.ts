import { items } from './Items';

export type Category = {
  id: number;
  name: string;
  items: items[];
};