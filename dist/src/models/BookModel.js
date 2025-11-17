"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookModel = void 0;
const mongoose_1 = require("mongoose");
const BookClass_1 = require("../classes/BookClass");
const BookSchema = new mongoose_1.Schema({
    title: { type: String, required: true },
    author: { type: String, required: true },
    pages: { type: Number, required: true, min: 0 },
    pagesRead: { type: Number, required: true, min: 0, default: 0 },
    status: { type: String, enum: Object.values(BookClass_1.BookStatus), required: true },
    price: { type: Number, required: true, min: 0 },
    format: { type: String, enum: Object.values(BookClass_1.BookFormat), required: true },
    suggestedBy: { type: String },
    finished: { type: Boolean, default: false }
}, { timestamps: true });
BookSchema.pre("save", function (next) {
    if (this.pagesRead >= this.pages) {
        this.finished = true;
        this.pagesRead = this.pages;
    }
    else {
        this.finished = false;
    }
    next();
});
exports.BookModel = (0, mongoose_1.model)("Book", BookSchema);
