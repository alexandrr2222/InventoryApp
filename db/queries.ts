import { pool } from "./pool";

export async function searchBook(search: string) {
  const results = await pool.query(
    "SELECT books.*, categories.name AS category_name FROM books LEFT JOIN categories ON books.category_id = categories.id WHERE title ILIKE $1 OR author ILIKE $1 OR year::text ILIKE $1;",
    [`%${search}%`],
  );
  const rows = results.rows;
  return rows.map((r) => {
    return {
      id: r.id,
      title: r.title,
      author: r.author,
      year: r.year,
      categoryName: r.category_name,
      categoryId: r.category_id,
    };
  });
}

export async function insertBook(
  title: string,
  author: string,
  year: number,
  categoryId: number,
) {
  await pool.query(
    "INSERT INTO books (title, author, year, category_id) VALUES ($1, $2, $3, $4)",
    [title, author, year, categoryId],
  );
}

export async function deleteBook(id: number) {
  await pool.query("DELETE FROM books WHERE id = $1", [id]);
}
export async function editBook(
  id: number,
  title: string,
  author: string,
  year: number,
  categoryId: number,
) {
  await pool.query(
    "UPDATE books SET title = $1, author = $2, year = $3, category_id = $4 WHERE id = $5",
    [title, author, year, categoryId, id],
  );
}

// CATEGORIES
export async function selectCategory(selectedCategory: number) {
  const results = await pool.query(
    "SELECT books.*, categories.name AS category_name FROM books LEFT JOIN categories ON books.category_id = categories.id WHERE books.category_id = $1;",
    [selectedCategory],
  );
  const rows = results.rows;
  return rows.map((r) => {
    return {
      id: r.id,
      title: r.title,
      author: r.author,
      year: r.year,
      categoryName: r.category_name,
      categoryId: r.category_id,
    };
  });
}
export async function getAllCategories() {
  const { rows } = await pool.query("SELECT * FROM categories");
  return rows;
}

export async function insertCategory(name: string) {
  await pool.query("INSERT INTO categories (name) VALUES ($1)", [name]);
}
export async function editCategory(name: string, id: number) {
  await pool.query("UPDATE categories SET name = $1 WHERE id = $2", [name, id]);
}

export async function deleteCategory(id: number) {
  await pool.query("DELETE FROM categories WHERE id = $1", [id]);
}
