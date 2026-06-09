import { Component, computed, effect, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

interface Activite {
  id: number;
  nom: string;
  valeur: number;
  type: 'SPORT' | 'HYDRATATION';
}

@Component({
  selector: 'app-bilan-journalier',
  imports: [],
  standalone: true,
  templateUrl: './bilan-journalier.component.html',
  styleUrl: './bilan-journalier.component.css',
})
export class BilanJournalierComponent {
  totalCalories = signal(100);
  totalHydratation = signal(200);
  objectifCalorique = signal(2000);

  router = inject(Router);

  localStorage: Storage = window.localStorage;

  activites = signal<Activite[]>([
    { id: 1, type: 'SPORT', nom: 'Course à pied', valeur: 30 },
    { id: 2, type: 'HYDRATATION', nom: 'Eau', valeur: 500 },
  ]);

  constructor() {
    const storedActivites = this.localStorage.getItem('activites');
    if (storedActivites) {
      this.activites.set(JSON.parse(storedActivites));
    }

    effect(() => {
      this.localStorage.setItem('activites', JSON.stringify(this.activites()));
    });
  }

  getTotalCalories = computed(() => {
    return this.activites()
      .filter((a) => a.type === 'SPORT')
      .reduce((total, a) => total + a.valeur, 0);
  });

  getTotalHydratation = computed(() => {
    return this.activites()
      .filter((a) => a.type === 'HYDRATATION')
      .reduce((total, a) => total + a.valeur, 0);
  });

  getBilanCaloriqueRestant = computed(() => {
    return this.objectifCalorique() - this.getTotalCalories();
  });

  alertesDeSante = computed(() => {
    if (this.getTotalHydratation() < 1500) {
      return 'Avertissement critique : Risque de déshydratation !';
    } else if (this.getTotalHydratation() >= 1500 && this.getTotalCalories() > 500) {
      return 'Objectif Santé Atteint !';
    } else {
      return '';
    }

  });
      

 openPageFormActivity(){
  this.router.navigate(['/activity']);
 }
}
