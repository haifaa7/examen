import { Component, Input } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Book } from '../models/book';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [NgFor, NgIf, RouterModule],
  template: `
    <section class="book-list">
      <h2>Liste des livres</h2>

      <p *ngIf="!books || books.length === 0">Aucun livre à afficher.</p>

      <div class="grid" *ngIf="books && books.length > 0">
        <article
          class="book-card"
          *ngFor="let book of books"
          [routerLink]="['/books', getIdFromKey(book.key)]"
        >
          <img
            *ngIf="book.cover_id"
            [src]="'https://covers.openlibrary.org/b/id/' + book.cover_id + '-M.jpg'"
            [alt]="book.title"
          />
          <div class="book-info">
            <h3 [style.color]="getTitleColor(book.title)">{{ book.title }}</h3>
            <p *ngIf="book.first_publish_year">
              Première édition : {{ book.first_publish_year }}
            </p>
          </div>
        </article>
      </div>
    </section>
  `,
  styles: [`
    .book-list {
      padding: 1.5rem 2rem 2rem;
    }
    .book-list h2 {
      margin: 0 0 1.1rem;
      font-size: 1.4rem;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #0b1120;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .book-list h2::before {
      content: '';
      width: 5px;
      height: 24px;
      border-radius: 999px;
      background: linear-gradient(180deg, #22c55e, #38bdf8, #6366f1);
    }
    .book-list > p {
      margin: 0.5rem 0 0;
      font-size: 0.9rem;
      color: #64748b;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 1.5rem;
      margin-top: 1.1rem;
      align-items: stretch;
    }
    .book-card {
      position: relative;
      background: radial-gradient(circle at top left, #e5f4ff, #ffffff);
      border-radius: 1rem;
      border: 1px solid rgba(148,163,184,0.6);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow:
        0 16px 32px rgba(15,23,42,0.2),
        0 0 0 1px rgba(248,250,252,0.8);
      cursor: pointer;
      transition: transform 0.16s ease, box-shadow 0.16s ease, border-color 0.16s ease, translate 0.16s ease;
      backdrop-filter: blur(6px);
    }
    .book-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at top, rgba(56,189,248,0.16), transparent 60%);
      opacity: 0;
      transition: opacity 0.18s ease;
      pointer-events: none;
    }
    .book-card:hover {
      transform: translateY(-6px);
      box-shadow:
        0 24px 48px rgba(15,23,42,0.35),
        0 0 0 1px rgba(129,140,248,0.75);
      border-color: rgba(129,140,248,0.9);
    }
    .book-card:hover::before {
      opacity: 1;
    }
    .book-card img {
      width: 100%;
      height: 230px;
      object-fit: cover;
      background: #e2e8f0;
      border-bottom: 1px solid rgba(148,163,184,0.6);
      filter: saturate(1.05);
      transition: transform 0.25s ease, filter 0.25s ease;
    }
    .book-card:hover img {
      transform: scale(1.04);
      filter: saturate(1.2);
    }
    .book-info {
      padding: 0.85rem 1rem 1.1rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 0.35rem;
      min-height: 88px;
    }
    .book-info h3 {
      margin: 0;
      font-size: 1rem;
      font-weight: 600;
      color: #020617;
      line-height: 1.3;
    }
    .book-info p {
      margin: 0;
      font-size: 0.8rem;
      color: #475569;
    }
  `]
})
export class BookListComponent {
  @Input() books: Book[] = [];

  // Palette de couleurs modernes et professionnelles (Tailwind 700)
  private readonly titleColors = [
    '#0369a1', // Sky 700
    '#15803d', // Green 700
    '#7e22ce', // Purple 700
    '#c2410c', // Orange 700
    '#be185d', // Pink 700
    '#0f766e', // Teal 700
    '#4338ca', // Indigo 700
    '#b91c1c', // Red 700
  ];

  getTitleColor(title: string): string {
    if (!title) return this.titleColors[0];
    let hash = 0;
    for (let i = 0; i < title.length; i++) {
      // Simple hash function
      hash = title.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % this.titleColors.length;
    return this.titleColors[index];
  }

  // key est de la forme /works/OL17365W → on récupère seulement l'id
  getIdFromKey(key: string): string {
    if (!key) return '';
    const parts = key.split('/');
    return parts[parts.length - 1] || key;
  }
}

