export interface CropRequestUpdate {
  id: number,
  name: string,
  type: string,
  plantDate: Date,
  harvestDate: Date,
  status: string,
  fieldId: number,
  isActive: boolean
}
