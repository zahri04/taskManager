import { Routes } from '@angular/router';
import { Accueil } from './pages/accueil';
import { TacheListe } from './taches/tache-liste';
import { APropos } from './pages/a-propos';
import { PageIntrouvable } from './pages/page-introuvable';


export const routes: Routes = [
{ path: '', redirectTo: 'accueil', pathMatch: 'full' },
{ path: 'accueil', component: Accueil, title: 'Accueil' },
{ path: 'taches', component: TacheListe, title: 'Mes tâches' },
{ path: 'a-propos', component: APropos, title: 'À propos' },
{ path: '**', component: PageIntrouvable, title: 'Page introuvable' }]