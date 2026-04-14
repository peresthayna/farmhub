export interface CropRequestCreate {
  type: string,
  name: string,
  plantDate: Date,
  harvestDate: Date,
  status: string,
  fieldId: number,
  isActive: boolean
}
