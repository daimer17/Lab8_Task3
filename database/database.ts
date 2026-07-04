import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("todos.db");

export function initDatabase() {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS todos(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL
    );
  `);
}

export function getTodos() {
  return db.getAllSync("SELECT * FROM todos");
}

export function addTodo(title: string) {
  db.runSync(
    "INSERT INTO todos(title) VALUES(?)",
    [title]
  );
}

export function deleteTodo(id: number) {
  db.runSync(
    "DELETE FROM todos WHERE id=?",
    [id]
  );
}

export function updateTodo(id: number, title: string) {
  db.runSync(
    "UPDATE todos SET title=? WHERE id=?",
    [title, id]
  );
}