import { Client } from "pg";

const SQL = `
DROP TABLE IF EXISTS books, categories;

CREATE TABLE categories (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name TEXT NOT NULL UNIQUE
);

INSERT INTO categories (name) 
VALUES
  ('Fiction'),
  ('Technical'),
  ('History'),
  ('Philosophy'),
  ('Mythology');

CREATE TABLE books (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title TEXT NOT NULL,
  author TEXT,
  year INTEGER,
  category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL
);

INSERT INTO books (title, author, year, category_id)
VALUES
  -- Fiction (1)
  ('Crime and Punishment', 'Fyodor Dostoyevsky', 1866, 1),
  ('The Idiot', 'Fyodor Dostoyevsky', 1869, 1),
  ('The Brothers Karamazov', 'Fyodor Dostoyevsky', 1880, 1),
  ('Anna Karenina', 'Leo Tolstoy', 1878, 1),
  ('The Master and Margarita', 'Mikhail Bulgakov', 1967, 1),
  ('The Good Soldier Švejk', 'Jaroslav Hašek', 1921, 1),
  ('Nineteen Eighty-Four', 'George Orwell', 1949, 1),
  ('Dune', 'Frank Herbert', 1965, 1),

  -- Technical (2)
  ('A Philosophy of Software Design', 'John Ousterhout', 2018, 2),
  ('The Missing README', 'Chris Riccomini, Dmitriy Ryaboy', 2021, 2),
  ('A Common-Sense Guide to Data Structures and Algorithms in JavaScript', 'Jay Wengrow', 2024, 2),
  ('The Pragmatic Programmer', 'Andrew Hunt, David Thomas', 1999, 2),
  ('Designing Data-Intensive Applications', 'Martin Kleppmann', 2017, 2),
  ('Eloquent JavaScript', 'Marijn Haverbeke', 2011, 2),

  -- History (3)
  ('The History of the Decline and Fall of the Roman Empire', 'Edward Gibbon', 1776, 3),
  ('Guns, Germs, and Steel', 'Jared Diamond', 1997, 3),
  ('The Silk Roads: A New History of the World', 'Peter Frankopan', 2015, 3),
  ('SPQR: A History of Ancient Rome', 'Mary Beard', 2015, 3),
  ('Byzantium: The Surprising Life of a Medieval Empire', 'Judith Herrin', 2007, 3),
  ('The Histories', 'Herodotus', NULL, 3),

  -- Philosophy (4)
  ('Meditations', 'Marcus Aurelius', NULL, 4),
  ('The Republic', 'Plato', NULL, 4),
  ('Thus Spoke Zarathustra', 'Friedrich Nietzsche', 1883, 4),
  ('Beyond Good and Evil', 'Friedrich Nietzsche', 1886, 4),

  -- Mythology (5)
  ('The Prose Edda', 'Snorri Sturluson', NULL, 5),
  ('Norse Mythology', 'Neil Gaiman', 2017, 5),
  ('The Kalevala', 'Elias Lönnrot', 1835, 5),

  -- No category, to show the Uncategorized case
  ('Atomic Habits', 'James Clear', 2018, NULL);
`;

async function main() {
  console.log("seeding...");
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();
