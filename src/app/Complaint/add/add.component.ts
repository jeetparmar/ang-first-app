import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ItemService } from '../../services/item.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add',
  imports: [CommonModule, FormsModule],
  templateUrl: './add.component.html',
  styleUrl: './add.component.scss',
})
export class AddComplaintComponent {
  complaint = { youAreThe: '', type: '' };

  constructor(private itemService: ItemService, private router: Router) {}

  addComplaint(): void {}
}
