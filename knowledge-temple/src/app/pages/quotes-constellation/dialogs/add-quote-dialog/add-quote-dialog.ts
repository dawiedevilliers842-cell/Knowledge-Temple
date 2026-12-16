import { TextFieldModule } from '@angular/cdk/text-field';
import { Component, EventEmitter, inject, Output, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogContent, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { merge } from 'rxjs';
import { QuoteDataService } from '../../../../services/quote-data.service';
import { ToastService } from '../../../../services/toast';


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
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    ReactiveFormsModule,
    MatProgressSpinnerModule,
    TextFieldModule
  ],
  templateUrl: './add-quote-dialog.html',
  styleUrl: './add-quote-dialog.scss',
})
export class AddQuoteDialog {

  private readonly quoteDataService = inject(QuoteDataService);
  private toast = inject(ToastService);

  readonly quote = new FormControl('', [Validators.required,]);
  readonly quoteAuthor = new FormControl('', [Validators.required,]);

  addingQuote = signal(false);
  errorMessage = signal('');

  @Output() quoteAddedSuccessfully = new EventEmitter<boolean>();

  constructor() {
    merge(this.quote.statusChanges, this.quote.valueChanges)
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.updateErrorMessage());
  }

  readonly dialogRef = inject(MatDialogRef<AddQuoteDialog>);
  readonly data = inject<DialogData>(MAT_DIALOG_DATA);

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



  addQuote() {


    if (!this.quote.value || !this.quoteAuthor.value) {
      return;
    }

    const quote = {
      quote: this.quote.value,
      author: this.quoteAuthor.value,
      slug: this.createSlug(this.quote.value),
      word_count: this.countWords(this.quote.value),
      char_count: this.countCharacters(this.quote.value),
      length: this.countCharacters(this.quote.value) > 100 ? 'long' : 'short',
      tags: [],
    };
    this.addingQuote.set(true);
    this.quoteDataService.addQuote(quote).then((quote) => {
      this.addingQuote.set(false);
      this.quote.reset();
      this.quoteAuthor.reset();
      this.toast.show('Quote added successfully!', 'success');
      this.quoteAddedSuccessfully.emit(true)
    }).catch(error => {
      console.log(error);
    });
  }

  createSlug(text: string): string {
    return text.toLowerCase().replace(/ /g, '-');
  }

  countWords(text: string): number {
    const trimmed = text.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }

  countCharacters(text: string): number {
    return text.length;
  }

}
