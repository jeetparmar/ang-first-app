import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AddItemComponent } from './Item/add/add-item.component';
import { AppComponent } from './app.component';
import { EditItemComponent } from './Item/edit/edit-item.component';
import { ListComponent } from './Item/list/list.component';
import { ViewItemComponent } from './Item/view/view-item.component';
import { AddComplaintComponent } from './Complaint/add/add.component';

@NgModule({
  declarations: [
    AppComponent,
    ListComponent,
    AddItemComponent,
    EditItemComponent,
    ViewItemComponent,
    AddComplaintComponent,
  ],
  imports: [BrowserModule, AppRoutingModule, HttpClientModule, FormsModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
