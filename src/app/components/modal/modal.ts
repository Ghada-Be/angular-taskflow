import { Component, output } from '@angular/core';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [],
  templateUrl: './modal.html',
  styleUrl: './modal.scss'
})
export class Modal {

  closed = output<void>();

  close() {
    this.closed.emit();
  }

}