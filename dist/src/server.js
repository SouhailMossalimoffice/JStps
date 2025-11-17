"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const mongoose_1 = __importDefault(require("mongoose"));
const path_1 = __importDefault(require("path"));
const BookModel_1 = require("./models/BookModel");
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.static(path_1.default.join(__dirname, "../public")));
app.use("/dist/public", express_1.default.static(path_1.default.join(__dirname, "../dist/public")));
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/booktracker";
mongoose_1.default.connect(MONGODB_URI).then(() => console.log("Connected to MongoDB")).catch(err => console.error(err));
app.post("/api/books", async (req, res) => {
    try {
        const payload = req.body;
        if (!payload.title || !payload.author || typeof payload.pages !== "number") {
            return res.status(400).json({ message: "Missing required fields" });
        }
        const book = new BookModel_1.BookModel(payload);
        await book.save();
        res.status(201).json(book);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});
app.get("/api/books", async (req, res) => {
    try {
        const books = await BookModel_1.BookModel.find().sort({ createdAt: -1 });
        res.json(books);
    }
    catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});
app.get("/api/books/:id", async (req, res) => {
    try {
        const b = await BookModel_1.BookModel.findById(req.params.id);
        if (!b)
            return res.status(404).json({ message: "Not found" });
        res.json(b);
    }
    catch {
        res.status(500).json({ message: "Server error" });
    }
});
app.put("/api/books/:id", async (req, res) => {
    try {
        const payload = req.body;
        if (payload.pagesRead !== undefined && payload.pages !== undefined) {
            payload.pagesRead = Math.min(payload.pagesRead, payload.pages);
        }
        const book = await BookModel_1.BookModel.findById(req.params.id);
        if (!book)
            return res.status(404).json({ message: "Not found" });
        Object.assign(book, payload);
        await book.save();
        res.json(book);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});
app.delete("/api/books/:id", async (req, res) => {
    try {
        const r = await BookModel_1.BookModel.findByIdAndDelete(req.params.id);
        if (!r)
            return res.status(404).json({ message: "Not found" });
        res.json({ message: "Deleted" });
    }
    catch {
        res.status(500).json({ message: "Server error" });
    }
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
