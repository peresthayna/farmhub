import { Farm } from './../../../model/Farm';
import { ChangeDetectorRef, Component, ViewChild } from '@angular/core';
import { PoDropdownAction, PoModalComponent, PoModule, PoNotificationService, PoPageSlideComponent, PoTableColumn } from '@po-ui/ng-components';
import { Field } from '../../../model/Field';
import { FarmService } from '../../../core/services/farm/farm';
import { FieldService } from '../../../core/services/field/field';
import { FormsModule } from '@angular/forms';
import { FieldRequestCreate } from '../../../model/FieldRequestCreate';
import { FieldRequestUpdate } from '../../../model/FieldRequestUpdate';
import { GetFields } from '../get-fields/get-fields';
import { PageSlide } from '../../po/page-slide/page-slide';
import { Modal } from '../../po/modal/modal';

@Component({
  selector: 'app-field',
  imports: [PoModule, FormsModule, GetFields, PageSlide, Modal],
  templateUrl: './field.html',
  styleUrl: './field.css',
})
export class FieldList {
  @ViewChild(PageSlide) pageSlide: PageSlide;
  @ViewChild(Modal) modal: Modal;
  @ViewChild(GetFields) getFieldComponent: GetFields;
  isEdit: boolean = false;
  columns: Array<PoTableColumn> = [
    { property: 'id', label: 'Código', type: 'number', width: '10%' },
    { property: 'name', label: 'Nome do Talhão' },
    { property: 'size', label: 'Hectares' },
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
  farm: Farm = {} as Farm;
  fieldRequestCreate: FieldRequestCreate = {} as FieldRequestCreate;
  fieldRequestUpdate: FieldRequestUpdate = {} as FieldRequestUpdate;
  fields: Field[] = [];
  fieldSelected: Field = {} as Field;
  field: Field = {
    name: '',
    size: 0,
    farm: {} as Farm,
    actions: []
  };
  createDisabled = true;
  inputNames: any[] = [{
    id: 1,
    name: 'name',
    label: 'Nome',
    type: 'text',
    disabled: false
  },
  {
    id: 2,
    name: 'size',
    label: 'Tamanho (ha)',
    type: 'number',
    disabled: false
  }];

  constructor(
    private fieldService: FieldService,
    private cd: ChangeDetectorRef,
    private poNotification: PoNotificationService
  ) {}

  hasSelectedFarm(farm) {
    this.farm = farm;
  }

  hasSelectedField(field) {
    this.field = field;
  }

  hasLoadedFields(fields) {
    this.fields = fields;
  }

  loadFields() {
    this.getFieldComponent.loadFields();
  }

  submit() {
    if(this.isEdit) {
      this.fieldRequestUpdate.farmId = this.farm.id;
      this.fieldRequestUpdate.id = this.fieldSelected.id;
      this.fieldRequestUpdate.name = this.field.name;
      this.fieldRequestUpdate.size = this.field.size;

      this.fieldService.update(this.fieldRequestUpdate.id, this.fieldRequestUpdate).subscribe({
        next: (data) => {
          this.pageSlide.closeSlide();
          this.loadFields();
          this.clearFields();
          this.poNotification.success('Talhão atualizado com sucesso!');
        },
        error: (err) => {
          const errorMessage = err.status === 0
            ? 'Não foi possível conectar ao servidor.'
            : err.error?.message || err.message;
          this.poNotification.error('Erro ao atualizar talhão: ' + errorMessage);
        }
      });
    } else {
      this.fieldRequestCreate.farmId = this.farm.id;
      this.fieldRequestCreate.name = this.field.name;
      this.fieldRequestCreate.size = this.field.size;

      this.fieldService.create(this.fieldRequestCreate).subscribe({
        next: (data) => {
          this.pageSlide.closeSlide();
          this.loadFields();
          this.clearFields();
          this.poNotification.success('Talhão criado com sucesso!');
        },
        error: (err) => {
          const errorMessage = err.status === 0
            ? 'Não foi possível conectar ao servidor.'
            : err.error?.message || err.message;
          this.poNotification.error('Erro ao criar talhão: ' + errorMessage);
        }
      })
    }
  }

  changeValue(field) {
    this.field = field;
    this.createDisabled = this.field.name == '' || this.field.size == null;
    this.pageSlide.updateConfirmDisabled(this.createDisabled);
  }

  edit(row) {
    this.fieldSelected.id = row.id;
    this.field.name = row.name;
    this.field.size = row.size;
    this.pageSlide.openSlide();
    this.isEdit = true;
    this.createDisabled = false;
  }

  remove(row) {
    this.fieldSelected.id = row.id;
    this.fieldSelected.name = row.name;
    this.modal.open();
  }

  cancel() {
    this.modal.close();
    this.clearFields();
    this.cd.detectChanges();
  }

  confirmRemove() {
    this.fieldService.delete(this.fieldSelected.id).subscribe({
      next: (data) => {
        this.cancel();
        this.loadFields();
        this.poNotification.success('Talhão removido com sucesso!');
      },
      error: (err) => {
        const errorMessage = err.status === 0
            ? 'Não foi possível conectar ao servidor.'
            : err.error?.message || err.message;
        this.poNotification.error('Erro ao remover talhão: ' + errorMessage);
      }
    });
  }

  clearFields() {
    const farmAtual = this.farm;
    this.field = { name: '', size: null, farm: farmAtual, actions: [] };
    this.fieldSelected = {} as Field;
  }

  openSlide() {
    this.clearFields();
    this.isEdit = false;
    this.createDisabled = true;

    this.pageSlide.updateConfirmDisabled(this.createDisabled);

    this.pageSlide.openSlide();
  }
}
