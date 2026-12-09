import {Directive, input, output} from '@angular/core';

@Directive({
  selector: '[appConfirm]',
  host:{'(click)':'onClick()'}
})
export class Confirm {
  message = input('Are you sure?', { alias: 'appConfirm' });
  confirmed = output<void>();

  onClick(): void {
    if (window.confirm(this.message())) {
      this.confirmed.emit();
    }
  }
}
