import { FarmRequestUpdate } from './../../../model/FarmRequestUpdate';
import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { PoModule, PoNotificationService, PoTableColumn, PoTableModule } from '@po-ui/ng-components';
import { Farm } from '../../../model/Farm';
import { FarmService } from '../../../core/services/farm/farm';
import { PoTemplatesModule } from '@po-ui/ng-templates';
import { FormsModule } from '@angular/forms';
import { PageSlide } from "../../po/page-slide/page-slide";
import { Modal } from "../../po/modal/modal";
import { FarmRequestCreate } from '../../../model/FarmRequestCreate';

@Component({
  selector: 'app-farm-list',
  imports: [PoTableModule, PoModule, PoTemplatesModule, FormsModule, PageSlide, Modal],
  templateUrl: './farm-list.html',
  styleUrl: './farm-list.css',
  standalone: true
})
export class FarmList implements OnInit {
  @ViewChild(PageSlide) pageSlide: PageSlide;
  @ViewChild(Modal) modal: Modal;
  isEdit: boolean = false;
  farms: Farm[] = [];
  columns: Array<PoTableColumn> = [
    { property: 'id', label: 'Código', type: 'number', width: '10%' },
    { property: 'name', label: 'Nome da Fazenda' },
    { property: 'location', label: 'Localização' },
    { property: 'actions', label: 'Ações', type: 'icon',
      sortable: false,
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
  farm: Farm = {
    name: '',
    location: '',
    user: '',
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
    name: 'location',
    label: 'Localização',
    type: 'text',
    disabled: false
  }]

  constructor(
    private farmService: FarmService,
    private cdr: ChangeDetectorRef,
    private poNotification: PoNotificationService
  ) {}

  ngOnInit(): void {
    this.loadFarms();
  }

  loadFarms() {
    this.farmService.listAll().subscribe({
      next: (data) => {
        this.farms = data;
        this.farms.forEach(farm => farm.actions = ['edit', 'remove']);
        this.cdr.detectChanges();
      },
      error: (err) => {
        const errorMessage = err.status === 0
            ? 'Não foi possível conectar ao servidor.'
            : err.error?.message || err.message;
        this.poNotification.error('Erro ao buscar fazendas: ' + errorMessage);
      }
    });
  }

  submit() {
    if(this.isEdit) {
      let farmUpdate: FarmRequestUpdate = {} as FarmRequestUpdate;
      farmUpdate.id = this.farm.id;
      farmUpdate.name = this.farm.name;
      farmUpdate.location = this.farm.location;
      this.farmService.update(farmUpdate.id, farmUpdate).subscribe({
        next: (data) => {
          this.pageSlide.closeSlide();
          this.loadFarms();
          this.farm = { name: '', location: '', user: '', actions: [] };
          this.poNotification.success('Fazenda atualizada com sucesso!');
        },
        error: (err) => {
          const errorMessage = err.status === 0
            ? 'Não foi possível conectar ao servidor.'
            : err.error?.message || err.message;
          this.poNotification.error('Erro ao atualizar fazenda: ' + errorMessage);
        }
      });
    } else {
      let farmCreate: FarmRequestCreate = {} as FarmRequestCreate;
      farmCreate.name = this.farm.name;
      farmCreate.location = this.farm.location;
      this.farmService.create(farmCreate).subscribe({
        next: (data) => {
          this.pageSlide.closeSlide();
          this.loadFarms();
          this.farm = { name: '', location: '', user: '', actions: [] };
          this.poNotification.success('Fazenda criada com sucesso!');
        },
        error: (err) => {
          const errorMessage = err.status === 0
            ? 'Não foi possível conectar ao servidor.'
            : err.error?.message || err.message;
          this.poNotification.error('Erro ao criar fazenda: ' + errorMessage);
        }
      });
    }
  }

  changeValue(farm) {
    this.farm = farm;
    this.createDisabled = this.farm.name == '' || this.farm.location == '';
    this.pageSlide.updateConfirmDisabled(this.createDisabled);
  }

  edit(row) {
    this.farm.id = row.id;
    this.farm.name = row.name;
    this.farm.location = row.location;
    this.pageSlide.openSlide();
    this.isEdit = true;
    this.createDisabled = false;
  }

  remove(row) {
    this.farm.id = row.id;
    this.farm.name = row.name;
    this.modal.open();
  }

  confirmRemove() {
    this.farmService.delete(this.farm.id).subscribe({
      next: (data) => {
        this.modal.close();
        this.loadFarms();
        this.farm = { name: '', location: '', user: '', actions: [] };
        this.poNotification.success('Fazenda removida com sucesso!');
      },
      error: (err) => {
        const errorMessage = err.status === 0
            ? 'Não foi possível conectar ao servidor.'
            : err.error?.message || err.message;
        this.poNotification.error('Erro ao remover fazenda: ' + errorMessage);
      }
    });
  }

  openPageSlide() {
    this.farm = {} as Farm;
    this.pageSlide.openSlide();
  }
}
