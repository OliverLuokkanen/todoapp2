import { Pressable, StyleSheet, Text, View } from "react-native";
import type { Task } from "../hooks/useTodos";

type Props = {
  task: Task;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
};

export default function TaskItem({ task, onToggle, onRemove }: Props) {
  return (
    <View style={styles.row}>
      <Pressable style={styles.main} onPress={() => onToggle(task.id)}>
        <View style={[styles.dot, task.done && styles.dotDone]} />
        <Text style={[styles.text, task.done && styles.textDone]}>
          {task.text}
        </Text>
      </Pressable>

      <Pressable style={styles.remove} onPress={() => onRemove(task.id)}>
        <Text style={styles.removeText}>Remove</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#eee",
  },
  main: { flexDirection: "row", alignItems: "center", gap: 10, flex: 1 },
  dot: { width: 10, height: 10, borderRadius: 10, backgroundColor: "#bbb" },
  dotDone: { backgroundColor: "#16a34a" },
  text: { fontSize: 16 },
  textDone: { textDecorationLine: "line-through", color: "#777" },
  remove: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: "#ef4444",
    borderRadius: 8,
  },
  removeText: { color: "white", fontWeight: "600", fontSize: 12 },
});