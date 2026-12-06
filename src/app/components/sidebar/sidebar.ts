import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  imports: [],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss'
})
export class Sidebar {

  pageActive = input<string>('tasks');

  navigation = output<string>();

  naviguer(page: string): void {
    this.navigation.emit(page);
  }

}