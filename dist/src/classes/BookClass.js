"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Book = exports.BookFormat = exports.BookStatus = void 0;
var BookStatus;
(function (BookStatus) {
    BookStatus["Read"] = "Read";
    BookStatus["Reread"] = "Re-read";
    BookStatus["DNF"] = "DNF";
    BookStatus["CurrentlyReading"] = "Currently reading";
    BookStatus["ReturnedUnread"] = "Returned Unread";
    BookStatus["WantToRead"] = "Want to read";
})(BookStatus || (exports.BookStatus = BookStatus = {}));
var BookFormat;
(function (BookFormat) {
    BookFormat["Print"] = "Print";
    BookFormat["PDF"] = "PDF";
    BookFormat["Ebook"] = "Ebook";
    BookFormat["AudioBook"] = "AudioBook";
})(BookFormat || (exports.BookFormat = BookFormat = {}));
class Book {
    constructor(props) {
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
    updatePagesRead(newPagesRead) {
        if (newPagesRead < 0)
            throw new Error("pagesRead must be >= 0");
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
exports.Book = Book;
exports.default = Book;
