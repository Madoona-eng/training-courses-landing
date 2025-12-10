import { Component, OnInit, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DataService, Diploma } from '../../services/data.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, DecimalPipe],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  diplomas: Diploma[] = [];

  @ViewChild('heroSlider', { static: false }) heroSlider!: ElementRef<HTMLElement>;

  private slides: HTMLElement[] = [];
  private indicators: HTMLElement[] = [];
  private prevBtn?: HTMLElement | null;
  private nextBtn?: HTMLElement | null;
  private currentSlide = 0;
  private slideInterval: any = null;
  private mouseEnterHandler = () => this.stopAutoSlide();
  private mouseLeaveHandler = () => this.startAutoSlide();

  constructor(private dataService: DataService) { }

  ngOnInit(): void {
    this.diplomas = this.dataService.getDiplomas();
  }

  ngAfterViewInit(): void {
    const el = this.heroSlider?.nativeElement;
    if (!el) return;

    this.slides = Array.from(el.querySelectorAll('.slide')) as HTMLElement[];
    this.indicators = Array.from(el.querySelectorAll('.indicator')) as HTMLElement[];
    this.prevBtn = el.querySelector('.prev-btn');
    this.nextBtn = el.querySelector('.next-btn');

    if (!this.slides || this.slides.length === 0) {
      // nothing to do
      return;
    }

    // wire up buttons
    if (this.prevBtn) this.prevBtn.addEventListener('click', () => { this.stopAutoSlide(); this.prevSlide(); this.startAutoSlide(); });
    if (this.nextBtn) this.nextBtn.addEventListener('click', () => { this.stopAutoSlide(); this.nextSlide(); this.startAutoSlide(); });

    // indicators
    this.indicators.forEach((indicator, idx) => {
      indicator.addEventListener('click', () => { this.stopAutoSlide(); this.showSlide(idx); this.startAutoSlide(); });
    });

    // hover pause
    const heroRoot = el.querySelector('.hero-slider') || el;
    heroRoot.addEventListener('mouseenter', this.mouseEnterHandler);
    heroRoot.addEventListener('mouseleave', this.mouseLeaveHandler);

    // start
    this.showSlide(0);
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    this.stopAutoSlide();
    try {
      const el = this.heroSlider?.nativeElement;
      if (el) {
        const heroRoot = el.querySelector('.hero-slider') || el;
        heroRoot.removeEventListener('mouseenter', this.mouseEnterHandler);
        heroRoot.removeEventListener('mouseleave', this.mouseLeaveHandler);
      }
    } catch (e) {
      // ignore
    }
  }

  private showSlide(index: number) {
    if (!this.slides || this.slides.length === 0) return;
    if (index < 0) index = this.slides.length - 1;
    if (index >= this.slides.length) index = 0;

    this.slides.forEach(s => s.classList.remove('active-slide'));
    this.indicators.forEach(i => i.classList.remove('active'));

    this.slides[index].classList.add('active-slide');
    if (this.indicators[index]) this.indicators[index].classList.add('active');

    this.currentSlide = index;
  }

  private nextSlide() {
    const next = (this.currentSlide + 1) % this.slides.length;
    this.showSlide(next);
  }

  private prevSlide() {
    const prev = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
    this.showSlide(prev);
  }

  private startAutoSlide() {
    if (this.slideInterval) clearInterval(this.slideInterval);
    this.slideInterval = setInterval(() => this.nextSlide(), 2000);
  }

  private stopAutoSlide() {
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
      this.slideInterval = null;
    }
  }
}