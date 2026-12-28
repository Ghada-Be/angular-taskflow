import { Component, signal, inject } from '@angular/core';
import { Produit } from '../../models/produit.model';
import { ProduitCard } from '../produit-card/produit-card';
import { PanierService } from '../../services/panier';

@Component({
  selector: 'app-catalogue',
  standalone: true,
  imports: [ProduitCard],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.scss'
})
export class Catalogue {

  // Injection du service
  panier = inject(PanierService);

  // Liste réactive des produits
  produits = signal<Produit[]>([
    {
      id: 1,
      nom: 'Casque Bluetooth',
      prix: 349,
      description: 'Son haute qualité et réduction de bruit.',
      image: '🎧',
      disponible: true
    },
    {
      id: 2,
      nom: 'Clavier mécanique',
      prix: 499,
      description: 'Clavier moderne avec éclairage RGB.',
      image: '⌨️',
      disponible: true
    },
    {
      id: 3,
      nom: 'Souris sans fil',
      prix: 149,
      description: 'Souris ergonomique et rechargeable.',
      image: '🖱️',
      disponible: true
    },
    {
      id: 4,
      nom: 'Ordinateur portable',
      prix: 5999,
      description: 'Ordinateur performant pour les étudiants.',
      image: '💻',
      disponible: true
    },
    {
      id: 5,
      nom: 'Montre connectée',
      prix: 799,
      description: 'Suivi des activités et notifications.',
      image: '⌚',
      disponible: true
    },
    {
      id: 6,
      nom: 'Tablette tactile',
      prix: 2499,
      description: 'Tablette pour travailler et se divertir.',
      image: '📱',
      disponible: false
    }
  ]);

  // Ajouter un produit via le service
  ajouter(produit: Produit): void {
    this.panier.ajouter(produit);
  }

}