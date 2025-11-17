export enum BookStatus {
  Read = "Read",
  Reread = "Re-read",
  DNF = "DNF",
  CurrentlyReading = "Currently reading",
  ReturnedUnread = "Returned Unread",
  WantToRead = "Want to read"
}

export enum BookFormat {
  Print = "Print",
  PDF = "PDF",
  Ebook = "Ebook",
  AudioBook = "AudioBook"
}

export interface BookProps {
  title: string;
  author: string;
  pages: number;
  pagesRead: number;
  status: BookStatus;
  price: number;
  format: BookFormat;
  suggestedBy?: string;
  finished?: boolean;
}

export class Book {
  title: string;
  author: string;
  pages: number;
  pagesRead: number;
  status: BookStatus;
  price: number;
  format: BookFormat;
  suggestedBy?: string;
  finished: boolean;

  constructor(props: BookProps) {
    this.title = props.title;
    this.author = props.author;
    this.pages = props.pages;
    this.pagesRead = props.pagesRead;
    this.status = props.status;
    this.price = props.price;
    this.format = props.format;
    this.suggestedBy = props.suggestedBy;
    this.finished = Boolean(props.finished) || this.pagesRead >= this.pages;
  }

  currentlyAt() {
    const pct = this.pages === 0 ? 0 : Math.min(100, Math.round((this.pagesRead / this.pages) * 100));
    return { pagesRead: this.pagesRead, pages: this.pages, percentage: pct };
  }

  markFinished() {
    this.pagesRead = this.pages;
    this.finished = true;
  }

  updatePagesRead(newPagesRead: number) {
    if (newPagesRead < 0) throw new Error("pagesRead must be >= 0");
    this.pagesRead = Math.min(newPagesRead, this.pages);
    this.finished = this.pagesRead >= this.pages;
  }

  toJSON() {
    return {
      title: this.title,
      author: this.author,
      pages: this.pages,
      pagesRead: this.pagesRead,
      status: this.status,
      price: this.price,
      format: this.format,
      suggestedBy: this.suggestedBy,
      finished: this.finished
    };
  }

}
export default Book;
