// src/app/components/book-list/book-list.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { BookService } from '../../services/book';
import { Book } from '../../models/book';
import { SearchBarComponent } from '../search-bar/search-bar';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, RouterModule, SearchBarComponent], 
  templateUrl: './book-list.html',
  styleUrls: ['./book-list.css']
})
export class BookListComponent implements OnInit {
  booksList: Book[] = [];
  title: string = ''; 
  year: number | null = null;

  constructor(private bookService: BookService) {}

  ngOnInit(): void {
this.bookService.getBooksList().subscribe({
  next: (data) => this.booksList = data.works,
  error: () => this.booksList = []
});
  }
searchBooks(event: { title: string; year: number | null }) {
  this.bookService.searchBooks(event.title, event.year).subscribe({
    next: (data) => this.booksList = data.docs,
    error: () => this.booksList = []
  });
}




}
