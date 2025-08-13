import React from 'react'
import Todo from '../components/Todo'

const TodoList = ({ todos, deleteTodo, completeTodo }) => {

  return (
    <>
      {todos.reduce((acc, todo, idx) => {
        if (idx !== 0) acc.push(<hr key={`hr-${todo.id}`} />);
        acc.push(<Todo key={todo.id} todo={todo} deleteTodo={deleteTodo} completeTodo={completeTodo} />);
        return acc;
      }, [])}
    </>
  )
}

export default TodoList
