import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListComponent } from './Item/list/list.component';
import { AddItemComponent } from './Item/add/add-item.component';
import { EditItemComponent } from './Item/edit/edit-item.component';
import { ViewItemComponent } from './Item/view/view-item.component';
import { AddComplaintComponent } from './Complaint/add/add.component';

const routes: Routes = [
  { path: '', component: ListComponent },
  { path: 'add', component: AddItemComponent },
  { path: 'edit/:id', component: EditItemComponent },
  { path: 'view/:id', component: ViewItemComponent },
  { path: 'add-complaint', component: AddComplaintComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
