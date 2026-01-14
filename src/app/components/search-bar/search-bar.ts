import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-bar.html',
  styleUrls: ['./search-bar.css']
})
export class SearchBarComponent {
  title: string = '';
  year: number | null = null;

  @Output() searchEvent = new EventEmitter<{ title: string; year: number | null }>();

  search() {
    this.searchEvent.emit({
      title: this.title,
      year: this.year
    });
  }
}
