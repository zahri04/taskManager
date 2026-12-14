import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
selector: 'app-accueil',
imports: [RouterLink],
template: `
<h2>Bienvenue</h2>
<p>Cette application gère une liste de tâches, entièrement dans le navigateur.</p>
<a routerLink="/taches">Voir mes tâches →</a>
`
})
export class Accueil { }