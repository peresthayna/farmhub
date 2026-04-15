import { Field } from "./Field";

export interface Crop {
  id?: number,
  name: string,
  type: string,
  plantDate: Date,
  harvestDate: Date,
  status: string,
  field: Field,
  actions: string[]
}
