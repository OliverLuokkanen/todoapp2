import { useEffect, useMemo, useState } from "react";
import { Alert, SafeAreaView, StyleSheet, Text, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";

export type Task = {
  id: string;
  text: string;
  done: boolean;
};

const STORAGE_KEY = "todoapp2.tasks.v1";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const doneCount = useMemo(
    () => tasks.filter((t) => t.done).length,
    [tasks]
  );

  useEffect(() => {
    const load = async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setTasks(parsed as Task[]);
      } catch {
        Alert.alert("Error", "Failed to load tasks from storage.");
      }
    };
    load();
  }, []);

  useEffect(() => {
    const save = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      } catch {
        // ignore
      }
    };
    save();
  }, [tasks]);

  const addTask = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    setTasks((prev) => [
      { id: String(Date.now()), text: trimmed, done: false },
      ...prev,
    ]);
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>Todo list</Text>
          <Text style={styles.counter}>
            Done {doneCount}/{tasks.length}
          </Text>
        </View>

        <AddTask onAdd={addTask} />
        <TaskList tasks={tasks} onToggle={toggleTask} />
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