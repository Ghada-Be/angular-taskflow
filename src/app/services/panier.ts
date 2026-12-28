import { Injectable, signal, computed } from '@angular/core';
import { Produit } from '../models/produit.model';

@Injectable({
  providedIn: 'root'
})
export class PanierService {

  // Signal privé contenant les produits du panier
  private state = signal<Produit[]>([]);

  // Accès en lecture seule
  readonly articles = this.state.asReadonly();

  // Nombre d'articles
  nombreArticles = computed(() =>
    this.articles().length
  );

  // Calcul du total
  total = computed(() =>
    this.articles().reduce(
      (somme, produit) => somme + produit.prix, 0
    )
  );

  // Ajouter un produit
  ajouter(produit: Produit): void {
    if (produit.disponible) {
      this.state.update(
        liste => [...liste, produit]
      );
    }
  }

  // Supprimer un article
  supprimer(index: number): void {
    this.state.update(
      liste => liste.filter((_, i) => i !== index)
    );
  }

  // Vider le panier
  vider(): void {
    this.state.set([]);
  }

}