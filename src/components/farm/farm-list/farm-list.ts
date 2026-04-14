import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { PoModule, PoTableColumn, PoTableModule } from '@po-ui/ng-components';
import { Farm } from '../../../model/Farm';
import { FarmService } from '../../../core/services/farm/farm';
import { PoTemplatesModule } from '@po-ui/ng-templates';
import { FormsModule } from '@angular/forms';
import { PageSlide } from "../../po/page-slide/page-slide";
import { Modal } from "../../po/modal/modal";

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
  rowId: number;
  rowName: string = '';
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
    type: 'text'
  },
  {
    id: 2,
    name: 'location',
    label: 'Localização',
    type: 'text'
  }]

  constructor(
    private farmService: FarmService,
    private cdr: ChangeDetectorRef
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
      error: (err) => console.error('Erro ao buscar fazendas', err)
    });
  }

  submit() {
    if(this.isEdit) {
      this.farmService.update(this.rowId, this.farm).subscribe({
        next: (data) => {
          this.pageSlide.closeSlide();
          this.loadFarms();
          this.farm = { name: '', location: '', user: '', actions: [] };
        },
        error: (err) => console.error('Erro ao atualizar fazenda', err)
      });
    } else {
      this.farmService.create(this.farm).subscribe({
        next: (data) => {
          this.pageSlide.closeSlide();
          this.loadFarms();
          this.farm = { name: '', location: '', user: '', actions: [] };
        },
        error: (err) => console.error('Erro ao criar fazenda', err)
      })
    }
  }

  changeValue(farm) {
    this.farm = farm;
    this.createDisabled = this.farm.name == '' || this.farm.location == '';
    this.pageSlide.updateConfirmDisabled(this.createDisabled);
  }

  edit(row) {
    this.rowId = row.id;
    this.farm.name = row.name;
    this.farm.location = row.location;
    this.pageSlide.openSlide();
    this.isEdit = true;
    this.createDisabled = false;
  }

  remove(row) {
    this.rowName = row.name;
    this.rowId = row.id;
    this.modal.open();
  }

  confirmRemove() {
    this.farmService.delete(this.rowId).subscribe({
      next: (data) => {
        this.modal.close();
        this.loadFarms();
        this.farm = { name: '', location: '', user: '', actions: [] };
      },
      error: (err) => console.error('Erro ao remover fazenda', err)
    });
  }

  openPageSlide() {
    this.pageSlide.clean();
    this.pageSlide.openSlide();
  }
}
