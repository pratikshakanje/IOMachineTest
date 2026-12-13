import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PostDashboardComponent } from './shared/component/post/post-dashboard/post-dashboard.component';
import { PostFormComponent } from './shared/component/post/post-form/post-form.component';
import { PostCardComponent } from './shared/component/post/post-card/post-card.component';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { StdDashboardComponent } from './shared/component/student/std-dashboard/std-dashboard.component';
import { StdFormComponent } from './shared/component/student/std-form/std-form.component';
import { StdTableComponent } from './shared/component/student/std-table/std-table.component';

@NgModule({
  declarations: [
    AppComponent,
    PostDashboardComponent,
    PostFormComponent,
    PostCardComponent,
    StdDashboardComponent,
    StdFormComponent,
    StdTableComponent,
  
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    FormsModule,
    MatSnackBarModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
