import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
selector: 'app-page-introuvable',
imports: [RouterLink],
template: `
<h2>Page introuvable</h2>
<p class="erreur">L'adresse demandée n'existe pas.</p>
<a routerLink="/accueil">← Retour à l'accueil</a>
`,
styles: `.erreur { color: #B00020; font-weight: bold; }`
})
export class PageIntrouvable { }