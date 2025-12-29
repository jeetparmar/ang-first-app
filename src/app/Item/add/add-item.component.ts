import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ItemService } from '../../services/item.service';

@Component({
  selector: 'app-add-item',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-item.component.html',
  styleUrls: ['./add-item.component.css'],
})
export class AddItemComponent {
  item = { name: '' };

  constructor(private itemService: ItemService, private router: Router) {}

  addItem(): void {
    if (this.item.name === '') {
      alert('Name is required.');
      return;
    }
    this.itemService.addItem(this.item).subscribe(() => {
      this.router.navigate(['/']);
    });
  }
}
