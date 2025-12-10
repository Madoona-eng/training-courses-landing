import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { DiplomaDetailsComponent } from './components/diploma-details/diploma-details.component';
import { CourseDetailsComponent } from './components/course-details/course-details.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'diploma/:id', component: DiplomaDetailsComponent },
  { path: 'course/:id', component: CourseDetailsComponent },
  { path: '**', redirectTo: '' }
];
