import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { merge } from 'rxjs';


export interface DialogData {
  animal: string;
  name: string;
}

@Component({
  selector: 'app-add-quote-dialog',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatButtonModule,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './add-quote-dialog.html',
  styleUrl: './add-quote-dialog.scss',
})
export class AddQuoteDialog {

  readonly quote = new FormControl('', [Validators.required,]);
  readonly quoteAuthor = new FormControl('', [Validators.required,]);


  errorMessage = signal('');

  constructor() {
    merge(this.quote.statusChanges, this.quote.valueChanges)
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.updateErrorMessage());
  }

  readonly dialogRef = inject(MatDialogRef<AddQuoteDialog>);
  readonly data = inject<DialogData>(MAT_DIALOG_DATA);
  // readonly animal = model(this.data.animal);

  updateErrorMessage() {
    if (this.quote.hasError('required')) {
      this.errorMessage.set('You must enter a value');
    } else if (this.quote.hasError('email')) {
      this.errorMessage.set('Not a valid email');
    } else {
      this.errorMessage.set('');
    }
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

}
