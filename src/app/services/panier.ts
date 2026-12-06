import { Injectable, signal, computed } from '@angular/core';
import { Produit } from '../models/produit.model';

@Injectable({
  providedIn: 'root'
})
export class PanierService {

  articles = signal<Produit[]>([]);

  nombreArticles = computed(() =>
    this.articles().length
  );

  total = computed(() =>
    this.articles().reduce(
      (somme, produit) => somme + produit.prix, 0
    )
  );

  ajouter(produit: Produit): void {
    if (produit.disponible) {
      this.articles.update(
        articles => [...articles, produit]
      );
    }
  }

  supprimer(index: number): void {
    this.articles.update(
      articles => articles.filter((_, i) => i !== index)
    );
  }

  vider(): void {
    this.articles.set([]);
  }

}