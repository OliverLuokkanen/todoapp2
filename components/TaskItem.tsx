import { Pressable, StyleSheet, Text, View } from "react-native";
import { Task } from "../App";

type Props = {
  task: Task;
  onToggle: (id: string) => void;
};

export default function TaskItem({ task, onToggle }: Props) {
  return (
    <Pressable onPress={() => onToggle(task.id)}>
      <View style={styles.row}>
        <View style={[styles.dot, task.done && styles.dotDone]} />
        <Text style={[styles.text, task.done && styles.textDone]}>
          {task.text}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#eee",
  },
  dot: { width: 10, height: 10, borderRadius: 10, backgroundColor: "#bbb" },
  dotDone: { backgroundColor: "#16a34a" },
  text: { fontSize: 16 },
  textDone: { textDecorationLine: "line-through", color: "#777" },
});