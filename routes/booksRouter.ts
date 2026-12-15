import { Router } from "express";
import {
  createBookPost,
  createCategoryPost,
  deleteBookPost,
  deleteCategoryPost,
  editBookPost,
  editCategoryPost,
  getIndex,
  filterByCategory,
} from "../controllers/booksController";

export const booksRouter = Router();

booksRouter.get("/", getIndex);
booksRouter.post("/books/new", createBookPost);
booksRouter.post("/books/:id/delete", deleteBookPost);
booksRouter.post("/books/:id/edit", editBookPost);
booksRouter.post("/category/new", createCategoryPost);
booksRouter.post("/category/delete", deleteCategoryPost);
booksRouter.post("/category/edit", editCategoryPost);
booksRouter.get("/category/select", filterByCategory);
