import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Ipost } from 'src/app/shared/model/post';
import { UuidService } from 'src/app/shared/service/uuid.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit ,  OnChanges{

@ViewChild('postForm') postFormRef!: NgForm;

@Output() newPost: EventEmitter<Ipost> = new EventEmitter<Ipost>();

@Input() onSelectEdit ! : Ipost

@Output() emitUpdatePost : EventEmitter<Ipost> = new EventEmitter<Ipost>();

editid ! : string

isInEditMode : boolean = false;

  constructor(private _uuid: UuidService) { }

  ngOnInit(): void {
  }

  onAddPost(){
    if(this.postFormRef.invalid){
      this.postFormRef.form.markAllAsTouched()
    }
    else{
      const postAdd = {...this.postFormRef.value , id : this._uuid.getUuid()}

      this.newPost.emit(postAdd)

      this.postFormRef.reset()
    }
  }

  ngOnChanges(changes : SimpleChanges) : void{
    let selectedPost = changes['onSelectEdit']?.currentValue

    setTimeout(()=>{
      if(selectedPost){
        this.postFormRef.form.patchValue(selectedPost);
        this.isInEditMode = true;

        this.editid = selectedPost.id
      }
    })
  }


  onupdatePost(){
    const updatePost = {
      ...this.postFormRef.value,
      id: this.editid
    }

    this.emitUpdatePost.emit(updatePost)

    this.postFormRef.reset()
  }

}
