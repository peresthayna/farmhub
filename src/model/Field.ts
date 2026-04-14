import { Farm } from "./Farm";

export interface Field {
  id?: number;
  name: string;
  size: number;
  farm: Farm;
  actions: string[];
}
