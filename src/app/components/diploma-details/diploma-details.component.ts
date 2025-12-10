import { Component, OnInit } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DataService, Diploma, Course } from '../../services/data.service';

@Component({
  selector: 'app-diploma-details',
  standalone: true,
  imports: [CommonModule, RouterLink, DecimalPipe],
  templateUrl: './diploma-details.component.html',
  styleUrls: ['./diploma-details.component.css']
})
export class DiplomaDetailsComponent implements OnInit {
  diplomaId: number = 0;
  diploma: Diploma | undefined;
  courses: Course[] = [];
  relatedDiplomas: Diploma[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private dataService: DataService
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.diplomaId = +params['id'];
      this.loadDiploma();
    });
  }

  loadDiploma(): void {
    this.diploma = this.dataService.getDiplomaById(this.diplomaId);
    if (this.diploma) {
      this.courses = this.dataService.getCoursesByIds(this.diploma.courses);
      this.loadRelatedDiplomas();
    }
  }

  loadRelatedDiplomas(): void {
    // Get all diplomas and filter out current diploma, then take 6 related diplomas
    const allDiplomas: Diploma[] = this.dataService.getDiplomas();
    this.relatedDiplomas = allDiplomas
      .filter((d: Diploma) => d.id !== this.diplomaId)
      .slice(0, 6);
  }

  scrollCarousel(direction: 'prev' | 'next'): void {
    const container = document.querySelector('.carousel-track') as HTMLElement;
    if (!container) return;
    
    const scrollAmount = 340; // card width + gap
    if (direction === 'next') {
      container.scrollLeft += scrollAmount;
    } else {
      container.scrollLeft -= scrollAmount;
    }
  }

  scrollCoursesCarousel(direction: 'prev' | 'next'): void {
    const container = document.querySelector('.courses-carousel-track') as HTMLElement;
    if (!container) return;
    
    const scrollAmount = 340; // card width + gap
    if (direction === 'next') {
      container.scrollLeft += scrollAmount;
    } else {
      container.scrollLeft -= scrollAmount;
    }
  }

  goToCourse(courseId: number): void {
    this.router.navigate(['/course', courseId]);
  }

  registerForDiploma(): void {
    alert(`سيتم تسجيلك في دبلومة ${this.diploma?.name}`);
  }
}