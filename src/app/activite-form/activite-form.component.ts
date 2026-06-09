import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface Activite {
  id: number;
  nom: string;
  valeur: number;
  type: 'SPORT' | 'HYDRATATION';
}

@Component({
  selector: 'app-activite-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './activite-form.component.html',
  styleUrl: './activite-form.component.css',
})
export class ActiviteFormComponent {
  router = inject(Router);
  localStorage: Storage = window.localStorage;

  nom = signal('');
  valeur = signal<number>(0);
  type = signal<'SPORT' | 'HYDRATATION'>('SPORT');

  ajouterActivite(): void {
    if (!this.nom().trim() || this.valeur() <= 0) {
      return;
    }

    const storedActivites = this.localStorage.getItem('activites');
    const activites: Activite[] = storedActivites
      ? JSON.parse(storedActivites)
      : [];

    const newId =
      activites.length > 0 ? Math.max(...activites.map((a) => a.id)) + 1 : 1;

    const nouvelleActivite: Activite = {
      id: newId,
      nom: this.nom().trim(),
      valeur: this.valeur(),
      type: this.type(),
    };

    activites.push(nouvelleActivite);
    this.localStorage.setItem('activites', JSON.stringify(activites));

    this.router.navigate(['/']);
  }

  retour(): void {
    this.router.navigate(['/']);
  }
}
