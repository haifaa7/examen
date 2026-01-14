import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private http = inject(HttpClient);

  private readonly baseUrl = 'https://openlibrary.org';

  // 1) Tous les livres d'informatique
  getBooks(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/subjects/computers.json`);
  }

  // 2) Livre par identifiant /works/{id}.json
  getBookById(id: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/works/${id}.json`);
  }

  // 3) Recherche par titre
  //    Utilise l'API de recherche : /search.json?title=...
  searchByTitle(title: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/search.json`, {
      params: {
        title,
        limit: '20'
      },
    });
  }

  // 4) Recherche par année de première édition
  //    Ici on utilise le paramètre first_publish_year dans la recherche
  searchByYear(year: string | number): Observable<any> {
    // L'API OpenLibrary filtre mieux via le paramètre "q" sur le champ first_publish_year
    return this.http.get<any>(`${this.baseUrl}/search.json`, {
      params: {
        q: `first_publish_year:${String(year)}`,
        limit: '20'
      },
    });
  }
}

