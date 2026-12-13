import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istd } from 'src/app/shared/model/std';
import { UuidService } from 'src/app/shared/service/uuid.service';

@Component({
  selector: 'app-std-form',
  templateUrl: './std-form.component.html',
  styleUrls: ['./std-form.component.scss']
})
export class StdFormComponent implements OnInit, OnChanges {

  isInEditMode: boolean = false;

  @ViewChild('stdForm') stdFormRef !: NgForm;

  @Output() emitNewStd: EventEmitter<Istd> = new EventEmitter<Istd>()

  @Output() emitUpdatestd : EventEmitter<Istd> = new EventEmitter<Istd>()

  constructor(private _uuid: UuidService) { }

  @Input() onSelectEdit! : Istd

  editid !: string

  ngOnInit(): void {
  }

  onSubmit() {
    if (this.stdFormRef.invalid) {
      this.stdFormRef.form.markAllAsTouched()
    }
    else {
      const stdAdd = { ... this.stdFormRef.value, id: this._uuid.getUuid() }

      this.emitNewStd.emit(stdAdd)

      this.stdFormRef.reset()
    }
  }



  ngOnChanges(changes: SimpleChanges): void {
    let selectedPost = changes['onSelectEdit'].currentValue

    setTimeout(() => {
      if (selectedPost) {
        this.stdFormRef.form.patchValue(selectedPost);
        this.isInEditMode = true;

        this.editid = selectedPost.id
      }
    })
  }

  onUpdateStd(){
   const updatestd = {...this.stdFormRef.value, id: this.editid}

   this.emitUpdatestd.emit(updatestd)

   this.isInEditMode = false;

   this.stdFormRef.reset()
  }


}
