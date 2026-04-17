import { ChangeDetectorRef, Component, ViewChild } from '@angular/core';
import { PoModule, PoNotification, PoNotificationService, PoTableColumn } from '@po-ui/ng-components';
import { GetFields } from '../../field/get-fields/get-fields';
import { Farm } from '../../../model/Farm';
import { PageSlide } from '../../po/page-slide/page-slide';
import { Modal } from '../../po/modal/modal';
import { Inventory } from '../../../model/Inventory';
import { InventoryService } from '../../../core/services/inventory/inventory';
import { InventoryRequestCreate } from '../../../model/InventoryRequestCreate';
import { InventoryRequestUpdate } from '../../../model/InventoryRequestUpdate';

@Component({
  selector: 'app-inventory',
  imports: [PoModule, GetFields, PageSlide, Modal],
  templateUrl: './inventory.html',
  styleUrl: './inventory.css',
})
export class InventoryList {
  @ViewChild(PageSlide) pageSlide: PageSlide;
  @ViewChild(Modal) modal: Modal;
  isEdit: boolean = false;
  columns: Array<PoTableColumn> = [
    { property: 'id', label: 'Código', type: 'number', width: '10%' },
    { property: 'name', label: 'Descrição' },
    { property: 'quantity', label: 'Quantidade' },
    { property: 'unit', label: 'Unidade' },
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
  createDisabled = true;
  farm: Farm = {} as Farm;
  inventory: Inventory = {
    id: null,
    name: '',
    actions: [],
    farm: {} as Farm,
    quantity: null,
    unit: ''
  };
  inventories: Inventory[] = [];
  inputNames: any[] = [{
    id: 1,
    name: 'name',
    label: 'Descrição',
    type: 'text',
    disabled: false
  },
  {
    id: 2,
    name: 'quantity',
    label: 'Quantidade',
    type: 'number',
    disabled: false
  },
  {
    id: 3,
    name: 'unit',
    label: 'Unidade',
    type: 'text',
    disabled: false
  }];

  constructor(
    private inventoryService: InventoryService,
    private cd: ChangeDetectorRef,
    private poNotification: PoNotificationService
  ) {}

  hasSelectedFarm(farm) {
    this.farm = farm;
    this.getInventoriesByFarm();
  }

  getInventoriesByFarm() {
    this.inventoryService.getByFarmId(this.farm.id).subscribe({
      next: (data) => {
        this.inventories = [];
        this.inventories = data;
        this.inventories.forEach(inv => inv.actions = ['edit', 'remove']);
        },
        error: (err) => {
          const errorMessage = err.status === 0
              ? 'Não foi possível conectar ao servidor.'
              : err.error?.message || err.message;
          this.poNotification.error('Erro ao buscar estoque: ' + errorMessage);
        }
      });
  }

  edit(row) {
    this.inputNames.forEach(input => {
      if(input.id == 2 || input.id == 3) {
        input.disabled = true;
      };
    })
    this.inventory.id = row.id;
    this.inventory.name = row.name;
    this.inventory.quantity = row.quantity;
    this.inventory.unit = row.unit;
    this.pageSlide.openSlide();
    this.isEdit = true;
    this.createDisabled = false;
  }

  remove(row) {
    this.inventory.id = row.id;
    this.inventory.name = row.name;
    this.modal.open();
  }

  cancel() {
    this.modal.close();
    this.clearFields();
    this.cd.detectChanges();
  }

  confirmRemove() {
    this.inventoryService.delete(this.inventory.id).subscribe({
      next: (data) => {
        this.cancel();
        this.getInventoriesByFarm();
        this.poNotification.success('Estoque removido com sucesso!');
      },
      error: (err) => {
        const errorMessage = err.status === 0
          ? 'Não foi possível conectar ao servidor.'
          : err.error?.message || err.message;
        this.poNotification.error('Erro ao remover Estoque: ' + errorMessage);
      }
    });
  }

  clearFields() {
    const farmAtual = this.farm;
    this.inventory = {name: '', quantity: null, unit: '', farm: farmAtual, actions: []};
  }

  openSlide() {
    this.inputNames.forEach(input => input.disabled = false);
    this.clearFields();
    this.isEdit = false;
    this.createDisabled = true;

    this.pageSlide.updateConfirmDisabled(this.createDisabled);

    this.pageSlide.openSlide();
  }

  changeValue(inventory) {
    this.inventory = inventory;
    this.createDisabled = this.inventory.name == '' || this.inventory.quantity == null || this.inventory.unit == '';
    this.pageSlide.updateConfirmDisabled(this.createDisabled);
  }

  submit() {
    if(this.isEdit) {
      let invUpdate: InventoryRequestUpdate = {} as InventoryRequestUpdate;

      invUpdate.farmId = this.farm.id;
      invUpdate.id = this.inventory.id;
      invUpdate.name = this.inventory.name;
      invUpdate.quantity = this.inventory.quantity;
      invUpdate.unit = this.inventory.unit;

      this.inventoryService.update(invUpdate.id, invUpdate).subscribe({
        next: (data) => {
          this.pageSlide.closeSlide();
          this.getInventoriesByFarm();
          this.clearFields();
          this.cd.detectChanges();
          this.poNotification.success('Estoque atualizado com sucesso!');
        },
        error: (err) => {
          const errorMessage = err.status === 0
              ? 'Não foi possível conectar ao servidor.'
              : err.error?.message || err.message;
          this.poNotification.error('Erro ao atualizar Estoque: ' + errorMessage);
        }
      });
    } else {
      let invCreate: InventoryRequestCreate = {} as InventoryRequestCreate;

      invCreate.farmId = this.farm.id;
      invCreate.name = this.inventory.name;
      invCreate.quantity = this.inventory.quantity;
      invCreate.unit = this.inventory.unit;

      this.inventoryService.create(invCreate).subscribe({
        next: (data) => {
          this.pageSlide.closeSlide();
          this.getInventoriesByFarm();
          this.clearFields();
          this.cd.detectChanges();
          this.poNotification.success('Estoque criado com sucesso!');
        },
        error: (err) => {
          const errorMessage = err.status === 0
              ? 'Não foi possível conectar ao servidor.'
              : err.error?.message || err.message;
          this.poNotification.error('Erro ao criar estoque: ' + errorMessage);
        }
      })
    }
  }

}
