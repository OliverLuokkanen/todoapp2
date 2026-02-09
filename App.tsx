import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import { useTodos } from "./hooks/useTodos";

export default function App() {
  const { tasks, addTask, toggleTask, removeTask } = useTodos([]);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>Todo list</Text>
          <Text style={styles.counter}>
            Done {tasks.filter((t) => t.done).length}/{tasks.length}
          </Text>
        </View>

        <AddTask onAdd={addTask} />
        <TaskList tasks={tasks} onToggle={toggleTask} onRemove={removeTask} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 12 },
  headerRow: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  title: { fontSize: 28, fontWeight: "700" },
  counter: { fontSize: 14, color: "#666" },
});