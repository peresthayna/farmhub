import { Farm } from "./Farm";

export interface Inventory {
  id?: number;
  name: string;
  quantity: number;
  unit: string;
  farm: Farm;
  actions: string[];
}
