import { Component,signal } from "@angular/core";
import {Tache} from "../models/tache";

@Component({
    selector:"app-tache-liste",
    templateUrl:"./tache-liste.html",
    styleUrl: "./tache-liste.css"
})
export class TacheListe{
    taches = signal<Tache[]>([
{ id: 1, titre: 'Réviser TypeScript', faite: true },
{ id: 2, titre: 'Créer le projet', faite: false, echeance: '2026-12-15' },
{ id: 3, titre: 'Lire la doc Angular', faite: false },
]);
}