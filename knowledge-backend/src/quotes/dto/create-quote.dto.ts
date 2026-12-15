
export class CreateQuoteDto {
    slug: string;

    quote: string;

    author: string;

    tags: string[];

    word_count: number;

    char_count: number;

    length: string;
}
