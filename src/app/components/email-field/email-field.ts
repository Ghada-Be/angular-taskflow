
import { Component, model } from '@angular/core';

@Component({
  selector: 'app-email-field',
  standalone: true,
  imports: [],
  templateUrl: './email-field.html',
  styleUrl: './email-field.scss'
})
export class EmailField {

  // Communication bidirectionnelle parent / enfant
  value = model<string>('');

}
