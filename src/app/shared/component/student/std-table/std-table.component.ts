import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Istd } from 'src/app/shared/model/std';

@Component({
  selector: 'app-std-table',
  templateUrl: './std-table.component.html',
  styleUrls: ['./std-table.component.scss']
})
export class StdTableComponent implements OnInit {

  @Input() stdData !: Istd[]

  @Output() emitEditStd: EventEmitter<Istd> = new EventEmitter<Istd>()

  @Output() emitDeleteStd: EventEmitter<string> = new EventEmitter<string>()

  constructor() { }

  ngOnInit(): void {
  }

  onEditStd(std: Istd) {
    this.emitEditStd.emit(std)
  }

  onDeleteStd(id: string) {
    this.emitDeleteStd.emit(id)
  }

}
