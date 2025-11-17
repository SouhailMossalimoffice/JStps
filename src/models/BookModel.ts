import mongoose, { Schema, model } from "mongoose";
import { BookStatus, BookFormat } from "../classes/BookClass";

export interface IBookDoc extends mongoose.Document {
  title: string;
  author: string;
  pages: number;
  pagesRead: number;
  status: BookStatus;
  price: number;
  format: BookFormat;
  suggestedBy?: string;
  finished: boolean;
  createdAt: Date;
}

const BookSchema = new Schema<IBookDoc>(
  {
    title: { type: String, required: true },
    author: { type: String, required: true },
    pages: { type: Number, required: true, min: 0 },
    pagesRead: { type: Number, required: true, min: 0, default: 0 },
    status: { type: String, enum: Object.values(BookStatus), required: true },
    price: { type: Number, required: true, min: 0 },
    format: { type: String, enum: Object.values(BookFormat), required: true },
    suggestedBy: { type: String },
    finished: { type: Boolean, default: false }
  },
  { timestamps: true }
);

BookSchema.pre("save", function (next) {
  if (this.pagesRead >= this.pages) {
    this.finished = true;
    this.pagesRead = this.pages;
  } else {
    this.finished = false;
  }
  next();
});

export const BookModel = model<IBookDoc>("Book", BookSchema);
