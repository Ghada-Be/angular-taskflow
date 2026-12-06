import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'titleColor',
  standalone: true
})
export class TitleColorPipe implements PipeTransform {

  transform(value: string): string {
    return value.length > 10 ? 'red' : 'green';
  }

}