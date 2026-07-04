import { View, Text, StyleSheet } from "react-native";

export default function ExploreScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Практична №8
      </Text>

      <Text style={styles.text}>
        Завдання 3
      </Text>

      <Text style={styles.text}>
        TODO + SQLite
      </Text>

      <Text style={styles.text}>
        ✔ Додавання
      </Text>

      <Text style={styles.text}>
        ✔ Редагування
      </Text>

      <Text style={styles.text}>
        ✔ Видалення
      </Text>

      <Text style={styles.text}>
        ✔ Локальне збереження
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20,
  },

  text: {
    fontSize: 18,
    marginBottom: 10,
  },
});