import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { BookService } from '../services/book.service';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <!-- Titre principal de la librairie -->
    <div class="library-title-wrapper">
      <h1 class="library-title">Open Library — Détails du livre</h1>
      <p class="library-subtitle">Explorez les informations complètes de chaque ouvrage sélectionné</p>
    </div>

    <!-- État chargement -->
    <section class="details-container state" *ngIf="loading">
      <button class="back" routerLink="/">← Retour à la liste</button>
      <div class="state-inner">
        <div class="spinner"></div>
        <p>Chargement des détails du livre...</p>
      </div>
    </section>

    <!-- État erreur -->
    <section class="details-container state" *ngIf="!loading && error">
      <button class="back" routerLink="/">← Retour à la liste</button>
      <div class="state-inner error">
        <p>Une erreur est survenue lors du chargement du livre. Veuillez réessayer.</p>
        <button class="retry" type="button" (click)="reload()">Réessayer</button>
      </div>
    </section>

    <!-- Détails du livre -->
    <div class="book-details" *ngIf="!loading && !error && book">
      <div class="details-container">
        <div class="book-cover-large">
          <img [src]="getCoverUrl(book.covers?.[0])" [alt]="book.title" />
        </div>

        <div class="book-information">
          <h2 class="book-title">{{ book.title }}</h2>

          <p class="book-subtitle" *ngIf="book.subtitle">
            <strong>Sous-titre :</strong> {{ book.subtitle }}
          </p>

          <div class="book-metadata">
            <div class="meta-item" *ngIf="book.first_publish_year || book.created?.value">
              <span class="meta-label">Année de publication :</span>
              <span class="meta-value">
                {{ book.first_publish_year || (book.created?.value?.split('-')[0]) || 'N/A' }}
              </span>
            </div>

            <div class="meta-item" *ngIf="book.authors && book.authors.length > 0">
              <span class="meta-label">Auteur(s) :</span>
              <span class="meta-value">{{ formatAuthors(book.authors) }}</span>
            </div>

            <div class="meta-item meta-item-subjects" *ngIf="book.subjects && book.subjects.length > 0">
              <div class="meta-subjects-header">
                <span class="meta-label">Sujets</span>
                <span class="meta-subjects-count">
                  {{ book.subjects.length }} thèmes
                </span>
              </div>
              <div class="subjects">
                <span
                  *ngFor="let subject of book.subjects.slice(0, 10); let i = index"
                  class="subject-tag"
                  [style.animation-delay]="(i * 0.05) + 's'"
                >
                  {{ subject }}
                </span>
              </div>
            </div>
          </div>

          <div class="book-description">
            <h3>Description</h3>
            <p>{{ getDescription() }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="no-book" *ngIf="!loading && !error && !book">
      <p>Sélectionnez un livre pour voir les détails.</p>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      padding: 2rem 0 2.5rem;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      color: #0f172a;
    }

    .library-title-wrapper {
      text-align: center;
      margin-bottom: 1.5rem;
      color: #e5e7eb;
    }

    .library-title {
      margin: 0;
      font-size: clamp(1.8rem, 3vw, 2.4rem);
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      text-shadow: 0 8px 20px rgba(0,0,0,0.45);
    }

    .library-subtitle {
      margin: 0.35rem 0 0;
      font-size: 0.92rem;
      opacity: 0.85;
    }

    .book-details {
      display: flex;
      justify-content: center;
      padding: 0 1.5rem;
    }

    .details-container {
      display: grid;
      grid-template-columns: minmax(260px, 320px) minmax(0, 1fr);
      gap: 2rem;
      max-width: 1100px;
      width: 100%;
      background: radial-gradient(circle at top left, #eff6ff, #ffffff);
      border-radius: 1.5rem;
      border: 1px solid rgba(148, 163, 184, 0.7);
      box-shadow:
        0 24px 48px rgba(15, 23, 42, 0.35),
        0 0 0 1px rgba(255, 255, 255, 0.7);
      padding: 1.75rem 1.75rem 2rem;
      position: relative;
      overflow: hidden;
    }

    .details-container::before {
      content: '';
      position: absolute;
      inset: -30%;
      background: radial-gradient(circle at top, rgba(59,130,246,0.15), transparent 55%);
      opacity: 0.35;
      pointer-events: none;
    }

    .details-container.state {
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: flex-start;
    }

    .back {
      margin-bottom: 1.25rem;
      padding: 0.35rem 0.85rem;
      border-radius: 999px;
      border: 1px solid rgba(148,163,184,0.9);
      background: rgba(249,250,251,0.95);
      cursor: pointer;
      font-size: 0.85rem;
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      color: #111827;
      transition: background 0.15s ease, transform 0.1s ease, box-shadow 0.1s ease;
      position: relative;
      z-index: 2;
    }

    .back:hover {
      background: #e5e7eb;
      transform: translateY(-1px);
      box-shadow: 0 12px 25px rgba(15,23,42,0.25);
    }

    /* Colonne gauche : grande couverture */
    .book-cover-large {
      position: relative;
      align-self: flex-start;
      display: flex;
      justify-content: center;
      z-index: 1;
    }

    .book-cover-large::before {
      content: '';
      position: absolute;
      inset: 12% 6% -10%;
      border-radius: 1.25rem;
      background: radial-gradient(circle at top, rgba(15,23,42,0.18), rgba(15,23,42,0.7));
      filter: blur(4px);
      z-index: 0;
    }

    .book-cover-large img {
      position: relative;
      z-index: 1;
      width: 100%;
      max-width: 320px;
      aspect-ratio: 2 / 3;
      border-radius: 1rem;
      object-fit: cover;
      background: #e5e7eb;
      box-shadow:
        0 30px 60px rgba(15, 23, 42, 0.6),
        0 0 0 1px rgba(148, 163, 184, 0.8);
      transform-origin: center bottom;
      transform: rotate(-1.5deg) translateY(0);
      transition: transform 0.25s ease, box-shadow 0.25s ease, filter 0.25s ease;
    }

    .details-container:hover .book-cover-large img {
      transform: rotate(-0.3deg) translateY(-6px) scale(1.01);
      filter: saturate(1.1);
      box-shadow:
        0 36px 70px rgba(15, 23, 42, 0.75),
        0 0 0 1px rgba(129, 140, 248, 0.9);
    }

    /* Colonne droite : infos du livre */
    .book-information {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      gap: 1.1rem;
    }

    .book-title {
      margin: 0;
      font-size: clamp(1.8rem, 2.2vw, 2.3rem);
      font-weight: 800;
      letter-spacing: 0.02em;
      color: #020617;
    }

    .book-subtitle {
      margin: 0.2rem 0 0;
      font-size: 0.98rem;
      color: #4b5563;
    }

    .book-subtitle strong {
      font-weight: 600;
      color: #1e293b;
    }

    /* Métadonnées */
    .book-metadata {
      margin-top: 0.4rem;
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
    }

    .meta-item {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: 0.35rem;
      font-size: 0.92rem;
      color: #374151;
    }

    .meta-label {
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      font-size: 0.75rem;
      color: #6b7280;
    }

    .meta-value {
      font-weight: 500;
      color: #111827;
    }

    .meta-item-subjects {
      margin-top: 0.4rem;
      padding: 0.75rem 0.85rem 0.9rem;
      border-radius: 0.9rem;
      background: rgba(15,23,42,0.02);
      border: 1px dashed rgba(148, 163, 184, 0.7);
    }

    /* Sujets / tags */
    .meta-subjects-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.45rem;
    }

    .meta-subjects-count {
      font-size: 0.75rem;
      color: #6b7280;
      padding: 0.15rem 0.5rem;
      border-radius: 999px;
      border: 1px solid rgba(148, 163, 184, 0.7);
      background: rgba(248, 250, 252, 0.95);
    }

    .subjects {
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem;
    }

    .subject-tag {
      display: inline-flex;
      align-items: center;
      padding: 0.25rem 0.55rem;
      border-radius: 999px;
      font-size: 0.75rem;
      background: linear-gradient(135deg, #e0f2fe, #e0f2fe);
      color: #0369a1;
      border: 1px solid rgba(56, 189, 248, 0.5);
      box-shadow: 0 6px 12px rgba(15, 23, 42, 0.12);
      transform: translateY(4px);
      opacity: 0;
      animation: subjectIn 0.4s ease-out forwards;
    }

    @keyframes subjectIn {
      0% {
        opacity: 0;
        transform: translateY(6px) scale(0.96);
      }
      100% {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    /* Bloc résumé / description très travaillé */
    .book-description {
      position: relative;
      margin-top: 1.4rem;
      padding: 1.3rem 1.6rem 1.5rem 1.9rem;
      border-radius: 1.1rem;
      background: radial-gradient(circle at top left, rgba(129,140,248,0.14), rgba(15,23,42,0.02));
      border: 1px solid rgba(129, 140, 248, 0.85);
      box-shadow:
        0 20px 40px rgba(15,23,42,0.28),
        0 0 0 1px rgba(248,250,252,0.65);
      overflow: hidden;
    }

    .book-description::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 4px;
      background: linear-gradient(180deg, #22c55e, #38bdf8, #6366f1);
    }

    .book-description::after {
      content: 'Résumé du livre';
      position: absolute;
      top: 0.8rem;
      right: 1.1rem;
      font-size: 0.7rem;
      text-transform: uppercase;
      letter-spacing: 0.16em;
      color: rgba(148, 163, 184, 0.98);
    }

    .book-description h3 {
      margin: 0 0 0.55rem;
      font-size: 0.96rem;
      text-transform: uppercase;
      letter-spacing: 0.22em;
      font-weight: 800;
      color: #4b5563;
      display: flex;
      align-items: center;
      gap: 0.4rem;
    }

    .book-description h3::before {
      content: '❝';
      font-size: 1.35rem;
      color: #6366f1;
      opacity: 0.9;
    }

    .book-description p {
      margin: 0;
      line-height: 1.85;
      color: #020617;
      font-size: 0.97rem;
      text-align: justify;
      white-space: pre-line;
      max-height: 280px;
      overflow-y: auto;
      padding-right: 0.4rem;
    }

    .book-description p::first-letter {
      float: left;
      font-size: 2.5rem;
      line-height: 1;
      padding-right: 0.3rem;
      padding-top: 0.1rem;
      font-weight: 700;
      color: #6366f1;
      font-family: 'Georgia', 'Times New Roman', serif;
    }

    /* État sans livre sélectionné */
    .no-book {
      text-align: center;
      padding: 3rem 1.5rem;
      color: #6b7280;
      font-size: 0.95rem;
    }

    .state-inner {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
      padding: 1.5rem 0 0.5rem;
      color: #4b5563;
      font-size: 0.95rem;
    }

    .state-inner.error {
      color: #b91c1c;
    }

    .spinner {
      width: 26px;
      height: 26px;
      border-radius: 999px;
      border: 3px solid rgba(148,163,184,0.5);
      border-top-color: #6366f1;
      animation: spin 0.7s linear infinite;
    }

    .retry {
      margin-top: 0.25rem;
      padding: 0.45rem 1.2rem;
      border-radius: 999px;
      border: none;
      background: linear-gradient(135deg, #ef4444, #f97316);
      color: #fff;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 10px 24px rgba(185,28,28,0.45);
      transition: transform 0.12s ease, box-shadow 0.12s ease;
    }

    .retry:hover {
      transform: translateY(-1px);
      box-shadow: 0 16px 32px rgba(185,28,28,0.6);
    }

    .retry:active {
      transform: translateY(1px) scale(0.98);
      box-shadow: 0 8px 18px rgba(127,29,29,0.6);
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    /* Responsive */
    @media (max-width: 900px) {
      .details-container {
        grid-template-columns: 1fr;
      }

      .book-cover-large {
        justify-content: center;
      }

      .book-cover-large img {
        max-width: 260px;
        transform: rotate(-0.5deg);
      }
    }
  `]
})
export class BookDetailsComponent implements OnInit {
  book: any = null;
  loading = false;
  error = false;
  private bookId = '';

  constructor(
    private route: ActivatedRoute,
    private bookService: BookService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const idFromRoute = this.route.snapshot.paramMap.get('id');
    if (!idFromRoute) {
      return;
    }

    this.bookId = idFromRoute;
    this.reload();
  }

  reload(): void {
    if (!this.bookId) return;

    this.loading = true;
    this.error = false;
    this.book = null; // Réinitialiser pour éviter d'afficher l'ancien livre
    this.cdr.detectChanges(); // Force la détection de changement

    // Utilisation demandée dans l'énoncé
    this.bookService.getBookById(this.bookId).subscribe({
      next: (data) => {
        this.book = data;
        this.loading = false;
        this.error = false;
        this.cdr.detectChanges(); // Force la détection de changement
      },
      error: () => {
        this.loading = false;
        this.error = true;
        this.book = null; // S'assurer que book est null en cas d'erreur
        this.cdr.detectChanges(); // Force la détection de changement
      }
    });
  }

  // Helpers pour le template "pro"
  getCoverUrl(coverId?: number): string {
    if (coverId) {
      return `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`;
    }
    return 'https://via.placeholder.com/300x450?text=No+Cover';
  }

  getDescription(): string {
    if (!this.book || !this.book.description) {
      return 'Aucune description disponible.';
    }
    if (typeof this.book.description === 'string') {
      return this.book.description;
    }
    if (this.book.description && this.book.description.value) {
      return this.book.description.value;
    }
    return 'Aucune description disponible.';
  }

  formatAuthors(authors: any[]): string {
    if (!authors || authors.length === 0) {
      return 'Auteur inconnu';
    }
    // L’API works renvoie souvent { author: { key: '...' } } ou { name: '...' }
    return authors
      .map((a: any) => a.name || a.author?.key || 'Inconnu')
      .join(', ');
  }
}

