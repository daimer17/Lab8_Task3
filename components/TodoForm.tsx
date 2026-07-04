import React, { useState } from "react";
import {
  View,
  TextInput,
  Pressable,
  Text,
  StyleSheet,
} from "react-native";

type Props = {
  onAdd: (title: string) => void;
};

export default function TodoForm({ onAdd }: Props) {
  const [title, setTitle] = useState("");

  function add() {
    if (!title.trim()) return;

    onAdd(title);
    setTitle("");
  }

  return (
    <View>

      <TextInput
        style={styles.input}
        placeholder="Нове завдання"
        value={title}
        onChangeText={setTitle}
      />

      <Pressable
        style={styles.button}
        onPress={add}
      >
        <Text style={styles.text}>
          Додати
        </Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#1976D2",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  text: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
  },
});