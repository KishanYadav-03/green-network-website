import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';
import {
  HERO_SLIDES,
  STATS,
  SOLUTIONS,
  PRODUCTS,
  PARTNERS,
} from '../../data/site-data';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RevealOnScrollDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit, OnDestroy {
  readonly slides = HERO_SLIDES;
  readonly stats = STATS;
  readonly solutions = SOLUTIONS;
  readonly products = PRODUCTS;
  readonly partners = [...PARTNERS, ...PARTNERS];

  readonly activeSlide = signal(0);
  private intervalId?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    this.intervalId = setInterval(() => this.nextSlide(), 6000);
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  goToSlide(index: number): void {
    this.activeSlide.set(index);
    this.resetAutoplay();
  }

  nextSlide(): void {
    this.activeSlide.update((i) => (i + 1) % this.slides.length);
  }

  prevSlide(): void {
    this.activeSlide.update((i) => (i - 1 + this.slides.length) % this.slides.length);
    this.resetAutoplay();
  }

  private resetAutoplay(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
    this.intervalId = setInterval(() => this.nextSlide(), 6000);
  }
}
