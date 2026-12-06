import { Component, input, output } from '@angular/core';
import { Produit } from '../../models/produit.model';

@Component({
  selector: 'app-produit-card',
  imports: [],
  templateUrl: './produit-card.html',
  styleUrl: './produit-card.scss'
})
export class ProduitCard {

  produit = input.required<Produit>();

  ajouter = output<Produit>();

  ajouterAuPanier(): void {
    this.ajouter.emit(this.produit());
  }

}