import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { NgIf } from '@angular/common';
import { SearchBarComponent } from '../search-bar/search-bar.component';
import { BookListComponent } from '../book-list/book-list.component';
import { BookService } from '../services/book.service';
import { Book } from '../models/book';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgIf, SearchBarComponent, BookListComponent],
  template: `
    <!-- Header / Hero Section -->
    <header class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title">Open Library</h1>
        <p class="hero-subtitle">
          Votre porte d'entrée vers des millions d'ouvrages. Explorez, apprenez et évadez-vous.
        </p>
        <div class="search-container-wrapper">
           <app-search-bar (search)="onSearch($event)"></app-search-bar>
        </div>
      </div>
      <div class="hero-overlay"></div>
    </header>

    <!-- Features Section -->
    <section class="features-section">
      <div class="feature-card">
        <div class="feature-icon">📚</div>
        <h3>Collection Vaste</h3>
        <p>Accédez à une immense base de données de livres, mise à jour en temps réel.</p>
      </div>
      <div class="feature-card">
        <div class="feature-icon">⚡</div>
        <h3>Recherche Rapide</h3>
        <p>Trouvez instantanément ce que vous cherchez par titre ou par année.</p>
      </div>
      <div class="feature-card">
        <div class="feature-icon">🌟</div>
        <h3>Interface Moderne</h3>
        <p>Profitez d'une expérience utilisateur fluide, claire et professionnelle.</p>
      </div>
    </section>

    <!-- Main Content -->
    <main class="main-content">
      <div class="content-wrapper">
        <p *ngIf="loading" class="home-loading">
          <span class="spinner"></span> Recherche en cours...
        </p>
        
        <app-book-list *ngIf="!loading" [books]="booksList"></app-book-list>
      </div>
    </main>
  `,
  styles: [`
    :host {
      display: block;
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
      background-color: #f8fafc;
      min-height: 100vh;
    }

    /* Hero Section */
    .hero-section {
      position: relative;
      background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); /* Blue Palette */
      color: white;
      padding: 4rem 2rem 6rem;
      text-align: center;
      overflow: hidden;
    }

    .hero-overlay {
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background-image: radial-gradient(circle at 20% 80%, rgba(255,255,255,0.1) 0%, transparent 20%),
                        radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 20%);
      pointer-events: none;
    }

    .hero-content {
      position: relative;
      z-index: 10;
      max-width: 800px;
      margin: 0 auto;
    }

    .hero-title {
      font-size: clamp(2.5rem, 5vw, 3.5rem);
      font-weight: 800;
      margin: 0 0 1rem;
      letter-spacing: -0.02em;
      text-transform: uppercase;
      text-shadow: 0 4px 12px rgba(0,0,0,0.2);
    }

    .hero-subtitle {
      font-size: 1.125rem;
      margin: 0 auto 2.5rem;
      color: rgba(255, 255, 255, 0.9);
      max-width: 600px;
      line-height: 1.6;
    }

    .search-container-wrapper {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(8px);
      padding: 1.5rem;
      border-radius: 1rem;
      border: 1px solid rgba(255, 255, 255, 0.2);
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
      display: inline-block;
      width: 100%;
      max-width: 600px;
    }

    /* Features Section */
    .features-section {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
      max-width: 1200px;
      margin: -3rem auto 3rem;
      padding: 0 2rem;
      position: relative;
      z-index: 20;
    }

    .feature-card {
      background: white;
      padding: 2rem;
      border-radius: 1rem;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
      text-align: center;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      border-bottom: 4px solid transparent;
    }

    .feature-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
      border-bottom-color: #f97316; /* Orange hover */
    }

    .feature-icon {
      font-size: 2.5rem;
      margin-bottom: 1rem;
      background: #eff6ff;
      width: 64px;
      height: 64px;
      line-height: 64px;
      border-radius: 50%;
      margin-left: auto;
      margin-right: auto;
    }

    .feature-card h3 {
      font-size: 1.25rem;
      font-weight: 700;
      color: #1e293b;
      margin: 0 0 0.5rem;
    }

    .feature-card p {
      color: #64748b;
      font-size: 0.95rem;
      line-height: 1.5;
    }

    /* Main Content */
    .main-content {
      padding: 0 2rem 4rem;
    }

    .content-wrapper {
      max-width: 1200px;
      margin: 0 auto;
    }

    .home-loading {
      text-align: center;
      padding: 3rem;
      color: #475569;
      font-size: 1.1rem;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
    }

    .spinner {
      width: 24px;
      height: 24px;
      border: 3px solid #e2e8f0;
      border-top-color: #3b82f6;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `]
})
export class HomeComponent implements OnInit {
  booksList: Book[] = [];
  loading = false;

  constructor(
    private bookService: BookService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadDefaultBooks();
  }

  onSearch(criteria: { title: string; year: number | null }) {
    const { title, year } = criteria;

    // Eviter de lancer une recherche pour une seule lettre (trop lourd)
    if (title && title.length < 2) {
      return;
    }

    this.loading = true;
    this.cdr.detectChanges(); // Force la détection de changement

    if (title) {
      this.bookService.searchByTitle(title).subscribe({
        next: (data) => {
          this.booksList = (data.docs || []).map((d: any) => ({
            key: d.key,
            title: d.title,
            edition_count: d.edition_count,
            cover_id: d.cover_i,
            first_publish_year: d.first_publish_year,
            subtitle: d.subtitle,
            description: '',
          }) as Book);
          this.loading = false;
          this.cdr.detectChanges(); // Force la détection de changement
        },
        error: () => {
          this.loading = false;
          this.cdr.detectChanges(); // Force la détection de changement
        },
      });
    } else if (year) {
      this.bookService.searchByYear(year).subscribe({
        next: (data) => {
          this.booksList = (data.docs || []).map((d: any) => ({
            key: d.key,
            title: d.title,
            edition_count: d.edition_count,
            cover_id: d.cover_i,
            first_publish_year: d.first_publish_year,
            subtitle: d.subtitle,
            description: '',
          }) as Book);
          this.loading = false;
          this.cdr.detectChanges(); // Force la détection de changement
        },
        error: () => {
          this.loading = false;
          this.cdr.detectChanges(); // Force la détection de changement
        },
      });
    } else {
      this.loadDefaultBooks();
    }
  }

  private loadDefaultBooks() {
    this.loading = true;
    this.cdr.detectChanges(); // Force la détection de changement
    this.bookService.getBooks().subscribe({
      next: (data) => {
        this.booksList = data.works || [];
        this.loading = false;
        this.cdr.detectChanges(); // Force la détection de changement
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges(); // Force la détection de changement
      },
    });
  }
}

