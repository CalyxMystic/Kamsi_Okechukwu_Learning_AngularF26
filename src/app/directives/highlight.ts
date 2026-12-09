import {Directive, input, signal} from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host:{
    '(mouseenter)': 'hovered.set(true)',
    '(mouseleave)': 'hovered.set(false)',
    '[style.backgroundColor]': 'hovered() ? color() : null',
  }
})
export class HighlightDirective {
  color = input('#3b2f63', { alias: 'appHighlight' });
  hovered = signal(false);
}
