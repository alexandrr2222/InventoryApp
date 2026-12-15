import path from "node:path";
import express from "express";
import { booksRouter } from "./routes/booksRouter";

const app = express();
const PORT = process.env.PORT || 3000;

const assetsPath = path.join(import.meta.dirname, ".", "public");
app.set("views", path.join(import.meta.dirname, ".", "views"));
app.set("view engine", "ejs");
app.use(express.static(assetsPath));
app.use(express.urlencoded({ extended: true }));

app.use("/", booksRouter);

app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`listening on port ${PORT}!`);
});
