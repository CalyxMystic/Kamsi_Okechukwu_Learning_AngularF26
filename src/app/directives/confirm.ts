import { Directive, inject, input, output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../components/confirm-dialog/confirm-dialog';

@Directive({
  selector: '[appConfirm]',
  host: { '(click)': 'onClick()' },
})
export class Confirm {
  private dialog = inject(MatDialog);

  message = input('Are you sure?', { alias: 'appConfirm' });
  confirmed = output<void>();

  onClick(): void {
    this.dialog
      .open(ConfirmDialog, { data: this.message() })
      .afterClosed()
      .subscribe(result => {
        if (result === true) {
          this.confirmed.emit();
        }
      });
  }
}
