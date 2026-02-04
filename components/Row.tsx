import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Todo } from '../types/Todo';

interface TodoItemProps {
  item: Todo;
  toggleDone: (id: number) => Promise<void>;
}

export function TodoItem({ item, toggleDone }: TodoItemProps) {
  return <View style={styles.todoItem}>
    <TouchableOpacity
      style={styles.todoText}
      onPress={() => toggleDone(item.id)}
    >
      <Text style={[
        styles.todoTextContent,
        item.completed ? styles.completedText : null
      ]}>
        {item.text}
      </Text>
    </TouchableOpacity>
  </View>;
}

const styles = StyleSheet.create({
  todoItem: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  todoText: {
    flex: 1,
  },
  todoTextContent: {
    fontSize: 16,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
});