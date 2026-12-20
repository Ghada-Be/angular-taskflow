
import { Component, signal, computed } from '@angular/core';
import { EmailField } from '../email-field/email-field';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [EmailField],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.scss'
})
export class ContactForm {

  // INFORMATIONS PERSONNELLES
  prenom = signal('');
  nom = signal('');

  // Le parent utilise un signal.
  // L'enfant EmailField utilise model().
  email = signal('');

  telephone = signal('');

  // ADRESSE DE LIVRAISON
  adresse = signal('');
  ville = signal('');
  codePostal = signal('');

  // ETAT DU FORMULAIRE
  soumissionTentee = signal(false);
  confirmation = signal(false);

  // VALIDATIONS AUTOMATIQUES
  prenomValide = computed(() =>
    this.prenom().trim().length >= 2
  );

  nomValide = computed(() =>
    this.nom().trim().length >= 2
  );

  emailValide = computed(() =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email().trim())
  );

  telephoneValide = computed(() => {
    const valeur = this.telephone().trim();
    const chiffres = valeur.replace(/\D/g, '');

    return /^\+?[\d\s()-]+$/.test(valeur) &&
           chiffres.length >= 9 &&
           chiffres.length <= 15;
  });

  adresseValide = computed(() =>
    this.adresse().trim().length >= 6
  );

  villeValide = computed(() =>
    this.ville().trim().length >= 2
  );

  // Code postal marocain : 5 chiffres
  codePostalValide = computed(() =>
    /^\d{5}$/.test(this.codePostal().trim())
  );

  // CALCUL AUTOMATIQUE DE VALIDITE
  formulaireValide = computed(() =>
    this.prenomValide() &&
    this.nomValide() &&
    this.emailValide() &&
    this.telephoneValide() &&
    this.adresseValide() &&
    this.villeValide() &&
    this.codePostalValide()
  );

  // Une modification annule la confirmation précédente
  modifier(): void {
    this.confirmation.set(false);
  }

  // VERIFICATION LOCALE DU FORMULAIRE
  valider(event: Event): void {
    event.preventDefault();

    this.soumissionTentee.set(true);

    if (!this.formulaireValide()) {
      this.confirmation.set(false);
      return;
    }

    this.confirmation.set(true);
  }

  // REINITIALISATION
  effacer(): void {
    this.prenom.set('');
    this.nom.set('');
    this.email.set('');
    this.telephone.set('');
    this.adresse.set('');
    this.ville.set('');
    this.codePostal.set('');

    this.soumissionTentee.set(false);
    this.confirmation.set(false);
  }
}
