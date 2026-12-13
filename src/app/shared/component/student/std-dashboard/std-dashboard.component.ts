import { Component, OnInit } from '@angular/core';
import { Istd } from 'src/app/shared/model/std';
import { SnackBarService } from 'src/app/shared/service/snack-bar.service';

@Component({
  selector: 'app-std-dashboard',
  templateUrl: './std-dashboard.component.html',
  styleUrls: ['./std-dashboard.component.scss']
})
export class StdDashboardComponent implements OnInit {

  selectedStd ! : Istd

  constructor(private _snackbar: SnackBarService) { }

  ngOnInit(): void {
  }

stdArr : Istd[] = [
  {
    id: "1",
    fname: "Pratik",
    lname: "Sharma",
    email: "pratik@gmail.com",
    contact: 9876543210,
  },
  {
    id: "2",
    fname: "Sneha",
    lname: "Patil",
    email: "sneha@gmail.com",
    contact: 9876543211,
  },
  {
    id: "3",
    fname: "Rahul",
    lname: "Deshmukh",
    email: "rahul@gmail.com",
    contact: 9876543212,
  },
  {
    id: "4",
    fname: "Priya",
    lname: "Kulkarni",
    email: "priya@gmail.com",
    contact: 9876543213,
  },
  {
    id: "5",
    fname: "Amit",
    lname: "Jadhav",
    email: "amit@gmail.com",
    contact: 9876543214,
  }
];

onAddStd(stdAdd: Istd){
  this.stdArr.unshift(stdAdd)

   this._snackbar.showSnackbar("Post created successfully!!!")
}

onEditStd(std: Istd){
  this.selectedStd = std
}

onUpdateStd(updatestd: Istd){
  const getInd = this.stdArr.findIndex(u => u.id === updatestd.id)

  this.stdArr[getInd] = updatestd

   this._snackbar.showSnackbar("Post updated successfully!!!")
  
}

onDeleteStd(id: string){
  let getInd = this.stdArr.findIndex(d => d.id === id)

  this.stdArr.splice(getInd, 1)

   this._snackbar.showSnackbar("Post deleted successfully!!!")

}
}
