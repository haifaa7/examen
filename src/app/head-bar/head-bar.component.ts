import { Component } from '@angular/core';

@Component({
  selector: 'app-head-bar',
  standalone: true,
  template: `
    <header class="head-bar">
      <div class="container">
        <div class="logo">
          <span class="logo-icon">📚</span>
          <span class="logo-text">Open<strong>Library</strong></span>
        </div>
        <nav class="nav-links">
          <a href="#" class="active">Accueil</a>
          <a href="#">Explorer</a>
          <a href="#">À propos</a>
        </nav>
      </div>
    </header>
  `,
  styles: [`
    :host {
      display: block;
      position: sticky;
      top: 0;
      z-index: 1000;
    }
    .head-bar {
      background: rgba(255, 255, 255, 0.9);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(0, 0, 0, 0.05);
      padding: 0.8rem 0;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .logo {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 1.25rem;
      color: #0f172a;
      font-weight: 700;
      letter-spacing: -0.02em;
    }
    .logo-icon {
      font-size: 1.5rem;
      background: linear-gradient(135deg, #2563eb, #3b82f6);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .logo-text strong {
      color: #2563eb;
    }
    .nav-links {
      display: flex;
      gap: 2rem;
    }
    .nav-links a {
      text-decoration: none;
      color: #64748b;
      font-weight: 500;
      font-size: 0.95rem;
      transition: color 0.2s ease;
      position: relative;
    }
    .nav-links a:hover, .nav-links a.active {
      color: #0f172a;
    }
    .nav-links a.active::after {
      content: '';
      position: absolute;
      bottom: -4px;
      left: 0;
      right: 0;
      height: 2px;
      background: #2563eb;
      border-radius: 99px;
    }
  `]
})
export class HeadBarComponent { }

