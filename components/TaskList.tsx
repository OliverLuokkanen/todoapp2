import { FlatList, StyleSheet, Text, View } from "react-native";
import TaskItem from "./TaskItem";
import type { Task } from "../hooks/useTodos";

type Props = {
  tasks: Task[];
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
};

export default function TaskList({ tasks, onToggle, onRemove }: Props) {
  return (
    <View style={styles.container}>
      {tasks.length === 0 ? (
        <Text style={styles.empty}>No tasks yet. Add one above.</Text>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TaskItem task={item} onToggle={onToggle} onRemove={onRemove} />
          )}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  empty: { color: "#777", paddingTop: 8 },
  separator: { height: 10 },
});