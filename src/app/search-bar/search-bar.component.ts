import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="search-wrapper">
      <div class="input-group">
        <label for="title" class="sr-only">Titre</label>
        <span class="icon">🔍</span>
        <input
          id="title"
          type="text"
          [(ngModel)]="title"
          (keyup.enter)="onSearch()"
          placeholder="Rechercher un livre..."
        />
      </div>
      
      <div class="divider"></div>

      <div class="input-group year-group">
        <label for="year" class="sr-only">Année</label>
        <span class="icon">📅</span>
        <input
          id="year"
          type="number"
          [(ngModel)]="year"
          (keyup.enter)="onSearch()"
          placeholder="Année"
        />
      </div>

      <button type="button" (click)="onSearch()" class="search-btn" aria-label="Rechercher">
        <span class="btn-icon">➜</span>
      </button>
    </div>
  `,
  styles: [`
    .search-wrapper {
      display: flex;
      align-items: center;
      background: white;
      padding: 0.5rem;
      border-radius: 99px;
      box-shadow: 
        0 4px 6px -1px rgba(0, 0, 0, 0.1), 
        0 2px 4px -1px rgba(0, 0, 0, 0.06),
        0 0 0 1px rgba(255, 255, 255, 0.2) inset;
      transition: box-shadow 0.3s ease, transform 0.2s ease;
      max-width: 600px;
      margin: 0 auto;
    }

    .search-wrapper:focus-within {
      box-shadow: 
        0 20px 25px -5px rgba(0, 0, 0, 0.1), 
        0 10px 10px -5px rgba(0, 0, 0, 0.04),
        0 0 0 4px rgba(59, 130, 246, 0.2); /* Blue ring */
      transform: translateY(-2px);
    }

    .input-group {
      display: flex;
      align-items: center;
      flex: 1;
      padding: 0 1rem;
      position: relative;
    }

    .year-group {
      flex: 0 0 140px; /* Moins large pour l'année */
    }

    .icon {
      font-size: 1.1rem;
      margin-right: 0.5rem;
      opacity: 0.5;
      filter: grayscale(1);
    }

    input {
      border: none;
      outline: none;
      width: 100%;
      background: transparent;
      font-size: 1rem;
      color: #1e293b;
      padding: 0.5rem 0;
    }

    input::placeholder {
      color: #94a3b8;
    }

    /* Supprime le syle par défaut des inputs number */
    input[type=number]::-webkit-inner-spin-button, 
    input[type=number]::-webkit-outer-spin-button { 
      -webkit-appearance: none; 
      margin: 0; 
    }

    .divider {
      width: 1px;
      height: 24px;
      background: #cbd5e1;
      margin: 0 0.5rem;
    }

    .search-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 42px;
      height: 42px;
      border-radius: 50%;
      border: none;
      background: linear-gradient(135deg, #3b82f6, #2563eb);
      color: white;
      cursor: pointer;
      transition: all 0.2s ease;
      box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
      margin-left: 0.5rem;
    }

    .search-btn:hover {
      background: linear-gradient(135deg, #2563eb, #1d4ed8);
      transform: scale(1.05);
      box-shadow: 0 6px 16px rgba(37, 99, 235, 0.4);
    }

    .search-btn:active {
      transform: scale(0.95);
    }

    .btn-icon {
      font-size: 1.2rem;
      font-weight: bold;
      line-height: 1;
    }

    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }
  `]
})
export class SearchBarComponent {
  title = '';
  year: number | null = null;

  @Output() search = new EventEmitter<{ title: string; year: number | null }>();

  onSearch() {
    this.search.emit({ title: this.title.trim(), year: this.year });
  }
}

