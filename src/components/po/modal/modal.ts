import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { PoModalComponent, PoModule } from '@po-ui/ng-components';

@Component({
  selector: 'app-modal',
  imports: [PoModule],
  templateUrl: './modal.html',
  styleUrl: './modal.css',
})
export class Modal {
  @Input() header: string;
  @Input() name: string;
  @Output() confirm: EventEmitter<boolean> = new EventEmitter<boolean>();
  @ViewChild('modal') modal: PoModalComponent;

  public close() {
    this.modal.close();
  }

  public open() {
    this.modal.open();
  }

  sendConfirm() {
    this.confirm.emit(true);
  }
}
