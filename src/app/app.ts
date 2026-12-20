import { Component, signal } from '@angular/core';
import { Header } from './components/header/header';
import { TaskList } from './components/task-list/task-list';
import { Catalogue } from './components/catalogue/catalogue';
import { Sidebar } from './components/sidebar/sidebar';
import { Footer } from './components/footer/footer';
import { ContactForm } from './components/contact-form/contact-form';

@Component({
  selector: 'app-root',
  imports: [
    Header,
    TaskList,
    Catalogue,
    Sidebar,
    Footer,
    ContactForm
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  pageActive = signal<string>('tasks');

  changerPage(page: string): void {
    this.pageActive.set(page);
  }

}