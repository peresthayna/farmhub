import { ChangeDetectorRef, Component, EventEmitter, Input, Output } from '@angular/core';
import { Farm } from '../../../model/Farm';
import { Field } from '../../../model/Field';
import { FarmService } from '../../../core/services/farm/farm';
import { FieldService } from '../../../core/services/field/field';
import { PoDropdownAction, PoModule, PoNotificationService } from '@po-ui/ng-components';

@Component({
  selector: 'app-get-fields',
  imports: [PoModule],
  templateUrl: './get-fields.html',
  styleUrl: './get-fields.css',
})
export class GetFields {
  farm: Farm = {} as Farm;
  field: Field = {} as Field;
  farms: Farm[] = [];
  fields: Field[] = [];
  actionsFarm: Array<PoDropdownAction> = [];
  actionsField: Array<PoDropdownAction> = [];
  @Output() selectedFarm = new EventEmitter<any>();
  @Output() selectedField = new EventEmitter<any>();
  @Output() loadedFields = new EventEmitter<any>();
  @Input() showFieldsDropdown: boolean = false;
  farmDropdownLabel: string = 'Selecionar fazenda';
  fieldDropdownLabel: string = 'Selecionar talhão';

  constructor(
    private farmService: FarmService,
    private fieldService: FieldService,
    private cd: ChangeDetectorRef,
    private poNotification: PoNotificationService
  ) {}

  ngOnInit(): void {
    this.farm = {} as Farm;
    this.loadFarms();
  }

  loadFarms() {
    this.farmService.listAll().subscribe({
      next: (data) => {
        this.farms = [];
        this.farms = data;
        this.farms.forEach(farm => {
          this.actionsFarm.push({ label: farm.name, action: () => this.selectFarm(farm)});
        });
        this.cd.detectChanges();
      },
      error: (err) => {
        const errorMessage = err.status === 0
          ? 'Não foi possível conectar ao servidor.'
          : err.error?.message || err.message;
        this.poNotification.error('Erro ao buscar fazendas: ' + errorMessage);
      }
    });
  }

  selectFarm(farm) {
    this.farm = farm;
    this.farmDropdownLabel = farm.name;
    this.selectedFarm.emit(this.farm);
    this.loadFields();
    this.fieldDropdownLabel = 'Selecionar talhão';
  }

  public loadFields() {
    this.fieldService.getByFarmId(this.farm.id).subscribe({
      next: (data) => {
        this.fields = [];
        this.fields = data;
        this.actionsField = [];
        this.fields.forEach(field => {
          field.actions = ['edit', 'remove'];
          this.actionsField.push({ label: field.name, action: () => this.selectField(field)});
        });
        this.loadedFields.emit(this.fields);
        this.cd.detectChanges();
      },
      error: (err) => {
        const errorMessage = err.status === 0
            ? 'Não foi possível conectar ao servidor.'
            : err.error?.message || err.message;
        this.poNotification.error('Erro ao buscar talhões: ' + errorMessage);
      }
    });
  }

  selectField(field) {
    this.field = field;
    this.fieldDropdownLabel = field.name;
    this.selectedField.emit(this.field);
  }
}
