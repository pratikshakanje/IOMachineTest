import { Component,EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Ipost } from 'src/app/shared/model/post';



@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
  @Input() postArr !: Ipost
 
  @Output() emitEditPost : EventEmitter<Ipost> = new EventEmitter<Ipost>()
  
  @Output() emitDeletePost : EventEmitter<string> = new EventEmitter<string>()

   constructor() { }

  ngOnInit(): void {
  }

  
  onEditPost(postArr: Ipost){
    console.log(postArr)
    this.emitEditPost.emit(postArr)
  }

  onDeletePost(id: string){
    this.emitDeletePost.emit(id)
  }
}
