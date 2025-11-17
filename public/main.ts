type Book = {
  _id?: string;
  title: string;
  author: string;
  pages: number;
  pagesRead: number;
  status: string;
  price: number;
  format: string;
  suggestedBy?: string;
  finished: boolean;
};

const api = {
  list: () => fetch("/api/books").then(r => r.json() as Promise<Book[]>),
  create: (b: Partial<Book>) => fetch("/api/books", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b) }).then(r => r.json()),
  update: (id: string, payload: Partial<Book>) => fetch(`/api/books/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }).then(r => r.json()),
  delete: (id: string) => fetch(`/api/books/${id}`, { method: "DELETE" }).then(r => r.json())
};

function el(tag: string, cls = "") {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  return e;
}

async function renderBooks() {
  const books = await api.list();
  const list = document.getElementById("booksList")!;
  list.innerHTML = "";

  let totalPages = 0;
  let totalPagesRead = 0;
  let totalBooksFinished = 0;

  books.forEach(b => {
    totalPages += b.pages;
    totalPagesRead += b.pagesRead;
    if (b.finished) totalBooksFinished++;

    const card = el("div", "border rounded p-4 flex flex-col md:flex-row md:justify-between gap-4");
    const left = el("div", "flex-1");
    left.innerHTML = `<div class="font-semibold">${escapeHtml(b.title)}</div>
      <div class="text-sm text-gray-600">${escapeHtml(b.author)} · ${b.format} · ${b.status}</div>
      <div class="text-sm mt-2">Pages: ${b.pages} · Read: ${b.pagesRead} · Price: ${b.price} MAD</div>`;

    const pct = b.pages === 0 ? 0 : Math.round((b.pagesRead / b.pages) * 100);

    const right = el("div", "flex flex-col items-end gap-2");
    const prog = el("div", "w-48 bg-gray-200 h-4 rounded overflow-hidden");
    prog.innerHTML = `<div style="width:${pct}%" class="h-4 bg-blue-500"></div>`;

    const pctText = el("div", "text-sm");
    pctText.textContent = `Read: ${pct}%`;

    const controls = el("div", "flex gap-2");
    const incBtn = el("button", "px-3 py-1 bg-green-500 text-white rounded text-sm");
    incBtn.textContent = "+1 page";
    incBtn.onclick = async () => {
      const newPages = Math.min(b.pages, b.pagesRead + 1);
      await api.update(b._id!, { pagesRead: newPages });
      await renderBooks();
    };

    const delBtn = el("button", "px-3 py-1 bg-red-500 text-white rounded text-sm");
    delBtn.textContent = "Delete";
    delBtn.onclick = async () => {
      if (!confirm("Delete this book?")) return;
      await api.delete(b._id!);
      await renderBooks();
    };

    controls.appendChild(incBtn);
    controls.appendChild(delBtn);

    right.appendChild(prog);
    right.appendChild(pctText);
    right.appendChild(controls);

    card.appendChild(left);
    card.appendChild(right);
    list.appendChild(card);
  });

  const global = document.getElementById("globalSummary")!;
  const booksCount = books.length;
  const avgPct = totalPages === 0 ? 0 : Math.round((totalPagesRead / totalPages) * 100);
  global.innerHTML = `
    <div>Books tracked: <strong>${booksCount}</strong></div>
    <div>Books finished: <strong>${totalBooksFinished}</strong></div>
    <div>Total pages: <strong>${totalPages}</strong></div>
    <div>Total pages read: <strong>${totalPagesRead}</strong></div>
    <div>Overall progress: <strong>${avgPct}%</strong></div>
  `;
}

function escapeHtml(s: any) {
  return String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("bookForm") as HTMLFormElement;
  form.onsubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const payload: any = {
      title: fd.get("title"),
      author: fd.get("author"),
      pages: Number(fd.get("pages")),
      pagesRead: Number(fd.get("pagesRead") || 0),
      status: fd.get("status"),
      format: fd.get("format"),
      price: Number(fd.get("price") || 0),
      suggestedBy: fd.get("suggestedBy")
    };
    await api.create(payload);
    form.reset();
    await renderBooks();
  };

  const clearBtn = document.getElementById("clearBtn")!;
  clearBtn.addEventListener("click", () => (form as HTMLFormElement).reset());

  renderBooks();
});
