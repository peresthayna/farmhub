import { CropRequestCreate } from './../../../model/CropRequestCreate';
import { Component, ViewChild } from '@angular/core';
import { PoModule, PoNotificationService, PoTableColumn } from '@po-ui/ng-components';
import { GetFields } from "../../field/get-fields/get-fields";
import { Field } from '../../../model/Field';
import { PageSlide } from '../../po/page-slide/page-slide';
import { Modal } from '../../po/modal/modal';
import { Crop } from '../../../model/Crop';
import { CropService } from '../../../core/services/crop/crop';
import { CropRequestUpdate } from '../../../model/CropRequestUpdate';

@Component({
  selector: 'app-crop',
  imports: [PoModule, GetFields, PageSlide, Modal],
  templateUrl: './crop.html',
  styleUrl: './crop.css',
})
export class CropList {
  @ViewChild(GetFields) getFieldComponent: GetFields;
  @ViewChild(PageSlide) pageSlide: PageSlide;
  @ViewChild(Modal) modal: Modal;
  isEdit: boolean = false;
  createDisabled: boolean = true;
  field: Field = {} as Field;
  crops: Crop[] = [];
  crop: Crop = {} as Crop;
  columns: Array<PoTableColumn> = [
    { property: 'id', label: 'Código', type: 'number', width: '10%' },
    { property: 'name', label: 'Nome da Safra' },
    { property: 'type', label: 'Tipo' },
    { property: 'plantDate', label: 'Data do plantio', type: 'date' },
    { property: 'harvestDate', label: 'Data da colheita', type: 'date' },
    { property: 'status', label: 'Status' },
    { property: 'actions', label: 'Ações', type: 'icon',
      icons: [
        {
          action: this.edit.bind(this),
          color: 'color-10',
          icon: 'an an-pencil',
          tooltip: 'Editar',
          value: 'edit'
        },
        {
          action: this.remove.bind(this),
          color: 'color-07',
          icon: 'an an-trash',
          tooltip: 'Remover',
          value: 'remove'
        }
      ] },
  ];
  inputNames: any[] = [{
    id: 1,
    name: 'name',
    label: 'Nome',
    type: 'text',
    disabled: false
  },
  {
    id: 2,
    name: 'type',
    label: 'Tipo',
    type: 'text',
    disabled: false
  },
  {
    id: 3,
    name: 'plantDate',
    label: 'Data do plantio',
    type: 'date',
    disabled: false
  },
  {
    id: 4,
    name: 'harvestDate',
    label: 'Data da colheita',
    type: 'date',
    disabled: false
  },
  {
    id: 5,
    name: 'status',
    label: 'Status',
    type: 'select',
    disabled: false,
    options: [{
      label: 'Plantado',
      action: () => this.select('Plantado')
    },
    {
      label: 'Crescendo',
      action: () => this.select('Crescendo')
    },
    {
      label: 'Colhido',
      action: () => this.select('Colhido')
    }]
  }];

  constructor(
    private cropService: CropService,
    private poNotification: PoNotificationService
  ) {}

  hasSelectedField(field) {
    this.field = field;
    this.loadCrops();
  }

  loadCrops() {
    this.cropService.getByFieldId(this.field.id).subscribe({
      next: (data) => {
        this.crops = [];
        this.crops = data;
        this.crops.forEach(crop => crop.actions = ['edit', 'remove']);
      }, error: (err) => {
        const errorMessage = err.status === 0
            ? 'Não foi possível conectar ao servidor.'
            : err.error?.message || err.message;
        this.poNotification.error('Erro ao buscar safras: ' + errorMessage);
      }
    })
  }

  loadFields() {
    this.getFieldComponent.loadFields();
  }

  openSlide() {
    this.clearFields();
    this.isEdit = false;
    this.createDisabled = true;

    this.pageSlide.updateConfirmDisabled(this.createDisabled);
    this.pageSlide.openSlide();
  }

  edit(row) {
    this.assignValues(row);
    this.pageSlide.openSlide();
    this.isEdit = true;
    this.createDisabled = false;
  }

  remove(row) {
    this.assignValues(row);
    this.modal.open();
  }

  assignValues(row) {
    this.crop.id = row.id;
    this.crop.name = row.name;
    this.crop.type = row.type;
    this.crop.plantDate = row.plantDate;
    this.crop.harvestDate = row.harvestDate;
    this.crop.status = row.status;
    this.select(row.status);
  }

  confirmRemove() {
    this.cropService.delete(this.crop.id).subscribe({
      next: (data) => {
        this.cancel();
        this.clearFields();
        this.poNotification.success('Safra removida com sucesso!');
      },
      error: (err) => {
        const errorMessage = err.status === 0
            ? 'Não foi possível conectar ao servidor.'
            : err.error?.message || err.message;
        this.poNotification.error('Erro ao remover safra: ' + errorMessage);
      }
    });
  }

  cancel() {
    this.loadCrops();
    this.modal.close();
  }

  submit() {
    if(this.isEdit) {
      let cropRequestUpdate: CropRequestUpdate = {} as CropRequestUpdate;
      cropRequestUpdate.fieldId = this.field.id;
      cropRequestUpdate.harvestDate = this.crop.harvestDate;
      cropRequestUpdate.name = this.crop.name;
      cropRequestUpdate.plantDate = this.crop.plantDate;
      cropRequestUpdate.status = this.crop.status;
      cropRequestUpdate.type = this.crop.type;
      cropRequestUpdate.id = this.crop.id;

      this.cropService.update(cropRequestUpdate.id, cropRequestUpdate).subscribe({
        next: (data) => {
          this.pageSlide.closeSlide();
          this.loadCrops();
          this.clearFields();
          this.poNotification.success('Safra atualizada com sucesso!');
        },
        error: (err) => {
          const errorMessage = err.status === 0
              ? 'Não foi possível conectar ao servidor.'
              : err.error?.message || err.message;
          this.poNotification.error('Erro ao atualizar safra: ' + errorMessage);
        }
      });
    } else {
      let cropRequestCreate: CropRequestCreate = {} as CropRequestCreate;
      cropRequestCreate.fieldId = this.field.id;
      cropRequestCreate.harvestDate = this.crop.harvestDate;
      cropRequestCreate.name = this.crop.name;
      cropRequestCreate.plantDate = this.crop.plantDate;
      cropRequestCreate.status = this.crop.status;
      cropRequestCreate.type = this.crop.type;

      this.cropService.create(cropRequestCreate).subscribe({
        next: (data) => {
          this.pageSlide.closeSlide();
          this.loadCrops();
          this.clearFields();
          this.poNotification.success('Safra criada com sucesso!');
        },
        error: (err) => {
          const errorMessage = err.status === 0
              ? 'Não foi possível conectar ao servidor.'
              : err.error?.message || err.message;
          this.poNotification.error('Erro ao criar safra: ' + errorMessage);
        }
      })
    }
  }

  changeValue(crop) {
    this.crop = crop;
    this.createDisabled = this.crop.name == '' || this.crop.plantDate == null || this.crop.status == null || this.crop.type == '';
    this.pageSlide.updateConfirmDisabled(this.createDisabled);
  }

  clearFields() {
    this.crop = {
      field: this.field,
      actions: ['edit', 'remove'],
      harvestDate: null,
      plantDate: null,
      status: '',
      name: '',
      type: ''
    }
    this.inputNames.forEach(input => {
      if(input.id == 5) {
        input.label = 'Status';
      }
    })
  }

  select(value) {
    this.inputNames.forEach(input => {
      if(input.id == 5) {
        input.label = value;
      }
    })
    let cropAux: Crop = this.crop;
    cropAux.status = value.toUpperCase();
    this.changeValue(cropAux);
  }
}
