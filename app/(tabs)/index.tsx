import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";

import TodoForm from "../../components/TodoForm";
import TodoItem from "../../components/TodoItem";

import {
  initDatabase,
  getTodos,
  addTodo,
  deleteTodo,
  updateTodo,
} from "../../database/database";

type Todo = {
  id: number;
  title: string;
};

export default function HomeScreen() {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    initDatabase();
    loadTodos();
  }, []);

  function loadTodos() {
    const data = getTodos() as Todo[];
    setTodos(data);
  }

  function handleAdd(title: string) {
    addTodo(title);
    loadTodos();
  }

  function handleDelete(id: number) {
    deleteTodo(id);
    loadTodos();
  }

  function handleEdit(id: number, title: string) {
    updateTodo(id, title);
    loadTodos();
  }

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        TODO SQLite
      </Text>

      <TodoForm onAdd={handleAdd} />

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TodoItem
            todo={item}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
});