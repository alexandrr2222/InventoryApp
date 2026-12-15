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
  ('History');

CREATE TABLE books (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title TEXT NOT NULL,
  author TEXT,
  year INTEGER,
  category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL
);

INSERT INTO books (title, author, year, category_id) 
VALUES
  ('Crime and Punishment', 'Fyodor Dostoyevsky', 1887, 1),
  ('Idiot', 'Fyodor Dostoyevsky', 1873, 1),
  ('History of the Roman Empire', 'Biggus Dickus', 1933, 3),
  ('Guns, Germs, and Steel', 'John Gunboy', 1794, 3),
  ('The Silk Roads: A New History of the World', 'Paula Eddie', 2015, 3),
  ('Poop engineering', 'Big Pooper', 2019, 2);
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
