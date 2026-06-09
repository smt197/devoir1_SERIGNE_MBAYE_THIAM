import { Routes } from '@angular/router';
import { BilanJournalierComponent } from './bilan-journalier/bilan-journalier.component';
import { ActiviteFormComponent } from './activite-form/activite-form.component';

export const routes: Routes = [
  { path: '', component: BilanJournalierComponent },
  { path: 'activity', component: ActiviteFormComponent },
];
