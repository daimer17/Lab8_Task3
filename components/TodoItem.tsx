import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  TextInput,
  StyleSheet,
} from "react-native";

type Todo = {
  id: number;
  title: string;
};

type Props = {
  todo: Todo;
  onDelete: (id: number) => void;
  onEdit: (id: number, title: string) => void;
};

export default function TodoItem({
  todo,
  onDelete,
  onEdit,
}: Props) {

  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);

  return (
    <View style={styles.card}>

      {editing ? (
        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
        />
      ) : (
        <Text style={styles.title}>
          {todo.title}
        </Text>
      )}

      <View style={styles.row}>

        <Pressable
          style={styles.edit}
          onPress={() => {

            if (editing) {
              onEdit(todo.id, title);
            }

            setEditing(!editing);

          }}
        >
          <Text style={styles.buttonText}>
            {editing ? "OK" : "Редагувати"}
          </Text>
        </Pressable>

        <Pressable
          style={styles.delete}
          onPress={() => onDelete(todo.id)}
        >
          <Text style={styles.buttonText}>
            Видалити
          </Text>
        </Pressable>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  card: {
    backgroundColor: "#fff",
    padding: 15,
    marginVertical: 8,
    borderRadius: 10,
    elevation: 2,
  },

  title: {
    fontSize: 18,
    marginBottom: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  edit: {
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 8,
  },

  delete: {
    backgroundColor: "#D32F2F",
    padding: 10,
    borderRadius: 8,
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },

});