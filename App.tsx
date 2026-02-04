import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Todo } from './types/Todo';
import React, { useEffect, useState } from 'react';
import { TodoItem } from './components/Row';

export default function App() {
  
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputText, setInputText] = useState('');

  useEffect(() =>{
    async function gettaskData(){
      try{
    const storedTodos = await AsyncStorage.getItem("todos");
    if (storedTodos) {
      setTodos(JSON.parse(storedTodos) as Todo[]);
    } else {
      setTodos([]);
    }
      } catch(e){
        console.log("Error")
      }
    }
    gettaskData()
  }, [])

  async function addTask(text: string) {
    try{
      const newtask = {
      id: todos.length + 1,
      text: text,
      completed: false
      }
      const newtodos = [...todos, newtask]
      setTodos(newtodos)
      setInputText('');
      await AsyncStorage.setItem("todos", JSON.stringify(newtodos))
    } catch(e){
      console.log("Error")
    }
  }

  const toggleDone = async (id: number) => {
    try{
      const task = todos.find(t => t.id === id)
      const newtodos = todos.map(task => {
        if(task.id === id) return { ...task, completed: !task.completed };
        return task; 
      });
      setTodos(newtodos)
      await AsyncStorage.setItem("todos", JSON.stringify(newtodos))
    }catch(e){
      console.log("Error")
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titleText}>Todo list</Text>
      
      <View style={styles.inputContainer}>
        <TextInput
        style={styles.textField}
          placeholder="Enter a task"
          value={inputText}
          onChangeText={setInputText}
        />
        <TouchableOpacity onPress={() => addTask(inputText)}>
          <Text style={styles.textButton}>Save</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TodoItem item={item} toggleDone={toggleDone}/>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  titleText: {
    fontSize: 24,
    textAlign: 'center',
  },
  textButton: {
    color: "blue",
    fontSize: 18,
    margin: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  textField: {
    flex: 1,
  },
});
