import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  private baseUrl = 'https://openlibrary.org';

  constructor(private http: HttpClient) {}

  getBooksList(): Observable<any> {
    return this.http.get(`${this.baseUrl}/subjects/computers.json`);
  }

  getBookById(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/works/${id}.json`);
  }

searchBooks(title: string, year: number | null): Observable<any> {
  let url = `${this.baseUrl}/search.json?`;

  if (title && title.trim() !== '') {
    url += `title=${encodeURIComponent(title)}&`;
  } else if (year) {
  
    url += `q=&`;
  }

  if (year) {
    url += `first_publish_year=${year}&`;
  }

  return this.http.get(url);
}




}
