import { Directive, input } from '@angular/core';

@Directive({
  selector: '[appFontSize]',
  standalone: true,
  host: {
    '[style.fontSize]': 'appFontSize()'
  }
})
export class FontSizeDirective {
  appFontSize = input<string>('16px');
}