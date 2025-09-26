import { Routes } from '@angular/router';
import { HomePage } from './view/home/home.page';
import { CadastrarPage } from './view/cadastrar/cadastrar.page';
import { DetalhesPage } from './view/detalhes/detalhes.page';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomePage },
  { path: 'cadastrar', component: CadastrarPage },
  { path: 'detalhes/:id', component: DetalhesPage },
  { path: '**', redirectTo: 'home' }
];