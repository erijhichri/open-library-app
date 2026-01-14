import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BookService } from '../../services/book';
import { CommonModule } from '@angular/common';




@Component({
  selector: 'app-book-details',
  imports: [CommonModule],
  templateUrl: './book-details.html',
  styleUrl: './book-details.css',
  standalone: true,
})




export class BookDetailsComponent implements OnInit {

  bookId!: string;
  book: any;

  constructor(
    private route: ActivatedRoute,
    private bookService: BookService,
     private router: Router 
  ) {}

  ngOnInit(): void {
    this.bookId = this.route.snapshot.paramMap.get('id')!;
    this.bookService.getBookById(this.bookId).subscribe(data => {
      this.book = data;
    });
  }
  goBack(): void { this.router.navigate(['/']); 
  
}}