import { Routes } from '@angular/router';
import {PersonListComponent} from './pages/person-list/person-list.component';
import {FilmListComponent} from './pages/film-list/film-list.component';

export const routes: Routes = [
  {path: 'persons', component: PersonListComponent},
  {path: 'films', component: FilmListComponent},
];
