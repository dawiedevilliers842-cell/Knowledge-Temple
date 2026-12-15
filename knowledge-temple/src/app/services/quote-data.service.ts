import { Injectable } from '@angular/core';
import { QuoteRecord } from '../pages/quotes-constellation/models/quote.types';


@Injectable({ providedIn: 'root' })
export class QuoteDataService {

  async loadFromNest(): Promise<QuoteRecord[]> {
    const url = 'http://localhost:3000/quotes';
    const response = await fetch(url);
    return response.json() as Promise<QuoteRecord[]>
  }

  async addQuote(quote: QuoteRecord): Promise<QuoteRecord> {
    const url = 'http://localhost:3000/quotes';
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(quote),
    });
    return response.json() as Promise<QuoteRecord>;
  }
}
