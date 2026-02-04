import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

type Props = {
  onAdd: (text: string) => void;
};

export default function AddTask({ onAdd }: Props) {
  const [text, setText] = useState("");

  const submit = () => {
    onAdd(text);
    setText("");
  };

  return (
    <View style={styles.row}>
      <TextInput
        style={styles.input}
        placeholder="Add a task..."
        value={text}
        onChangeText={setText}
      />
      <Pressable style={styles.button} onPress={submit}>
        <Text style={styles.buttonText}>Save</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 10, marginBottom: 12 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  button: {
    backgroundColor: "#111",
    paddingHorizontal: 14,
    borderRadius: 10,
    justifyContent: "center",
  },
  buttonText: { color: "white", fontWeight: "600" },
});