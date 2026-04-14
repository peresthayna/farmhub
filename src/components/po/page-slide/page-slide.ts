import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PoModule, PoPageSlideComponent } from '@po-ui/ng-components';

@Component({
  selector: 'app-page-slide',
  imports: [PoModule, FormsModule],
  templateUrl: './page-slide.html',
  styleUrl: './page-slide.css',
})
export class PageSlide {
  @ViewChild('pageSlide') pageSlide: PoPageSlideComponent;
  @Input() header: string = '';
  @Input() icon: string = '';
  @Input() inputNames: any = {} as any;
  @Input() object: any = {} as any;
  @Output() submitted: EventEmitter<any> = new EventEmitter<any>();
  @Output() updated: EventEmitter<any> = new EventEmitter<any>();
  isConfirmDisabled: boolean = true;

  submit() {
    this.submitted.emit(this.object);
  }

  changeValues() {
    this.updated.emit(this.object);
  }

  public openSlide() {
    this.pageSlide.open();
  }

  public closeSlide() {
    this.pageSlide.close();
  }

  public updateConfirmDisabled(value) {
    this.isConfirmDisabled = value;
  }

  public clean() {
    this.object = null;
    this.changeValues();
  }

}
