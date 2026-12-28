import { Component, input, output, signal } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { Task } from '../../models/task.model';
import { Modal } from '../modal/modal';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [DatePipe, UpperCasePipe, Modal],
  templateUrl: './task-card.html',
  styleUrl: './task-card.scss'
})
export class TaskCard {

  // Le parent envoie une tâche
  task = input.required<Task>();

  // L'enfant envoie l'ID de la tâche terminée
  completed = output<number>();

  // L'enfant envoie l'ID de la tâche supprimée
  removed = output<number>();

  // Signal pour gérer l'affichage de la fenêtre
  showModal = signal(false);

  // Terminer une tâche
  markDone(): void {
    this.completed.emit(this.task().id);
  }

  // Supprimer une tâche
  remove(): void {
    this.removed.emit(this.task().id);
  }

  // Ouvrir la fenêtre des détails
  openModal(): void {
    this.showModal.set(true);
  }

  // Fermer la fenêtre des détails
  closeModal(): void {
    this.showModal.set(false);
  }

}