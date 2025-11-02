import React from 'react';

import { Header } from './components/Header/Header';
import { TodoPanel } from './components/TodoPanel/TodoPanel';
import { TodoList } from './components/TodoList/TodoList';

import styles from './App.module.css'
const DEFAULT_TODO_LIST = [
  {id: 1, name: 'name1', description: 'descritpion 1', checked: false},
  {id: 2, name: 'name2', description: 'descritpion 2', checked: false},
  {
    id: 3,
    name: 'name 3',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat adipisci officiis nulla totam id, vero reprehenderit enim vel? Totam esse autem dolorem porro placeat! Perferendis eos sequi vitae quo placeat.',
    checked: true
  }
];

export const App = () => {
  const [todos, setTodos] = React.useState(DEFAULT_TODO_LIST);

  const addTodo = ({name, description}: Omit<Todo, 'checked' | 'id'>) => {
    setTodos([...todos, {id: todos[todos.length - 1].id + 1, description, name, checked:false}]);
  }

  const checkTodo = (id: Todo['id']) => {
    setTodos(
      todos.map((todo) => {
        if(todo.id === id){
          return {...todo, checked: !todo.checked};
        }
        return todo;
      })
    );
  };
  
  const deleteTodo = (id: Todo['id']) => {
    setTodos(todos.filter(todo => todo.id !== id))
  };

  return(
    <div className={styles.app_container}>
      <Header todoCount={todos.length}/>
      <TodoPanel addTodo={addTodo}></TodoPanel>
      <TodoList  todos={todos} checkTodo={checkTodo} deleteTodo={deleteTodo}/>
    </div>
  )
};

export default App;
