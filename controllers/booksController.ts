import type { Request, Response } from "express";
import * as db from "../db/queries.ts";

export async function getIndex(req: Request, res: Response) {
  let books;
  const search =
    typeof req.query.search === "string" ? req.query.search : undefined;
  if (search === undefined) books = await db.searchBook("");
  else books = await db.searchBook(search);
  const categories = await db.getAllCategories();
  res.render("index", {
    books,
    categories,
  });
}

export async function filterByCategory(req: Request, res: Response) {
  const categories = await db.getAllCategories();
  let books;
  if (!req.query.categorySelect) books = await db.searchBook("");
  else books = await db.selectCategory(Number(req.query.categorySelect));
  res.render("index", {
    books,
    categories,
    selectedCategory: req.query.categorySelect,
  });
}

export async function createBookPost(req: Request, res: Response) {
  await db.insertBook(
    req.body.title,
    req.body.author || null,
    req.body.year || null,
    req.body.categoryBook || null,
  );
  res.redirect("/");
}

export async function createCategoryPost(req: Request, res: Response) {
  await db.insertCategory(req.body.newCategory);
  res.redirect("/");
}
export async function editCategoryPost(req: Request, res: Response) {
  await db.editCategory(req.body.editCategory, Number(req.body.categorySelect));
  res.redirect("/");
}

export async function deleteBookPost(req: Request, res: Response) {
  if (typeof req.params.id === "string")
    await db.deleteBook(Number(req.params.id));
  res.redirect("/");
}
export async function editBookPost(req: Request, res: Response) {
  await db.editBook(
    Number(req.params.id),
    req.body.titleEdit,
    req.body.authorEdit || null,
    req.body.yearEdit || null,
    req.body.categoryBookEdit || null,
  );
  res.redirect("/");
}
export async function deleteCategoryPost(req: Request, res: Response) {
  await db.deleteCategory(Number(req.body.categorySelect));
  res.redirect("/");
}
