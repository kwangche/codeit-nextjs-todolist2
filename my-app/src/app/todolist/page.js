"use client"

import React, { useEffect, useState } from 'react'

const TodolistPage = () => {

  const [todos, setTodos] = useState([]);

  const handleComplete = async (todo)=>{
    try{
      await fetch(`http://localhost:4000/todos/${todo.id}`,{
        method: "PATCH",
        body: JSON.stringify({
          ...todo,
          isCompleted: !todo.isCompleted,
        }),
      });

    }catch (error){
      console.log('오류',error);
    }
  };

  const deleteItem = async (todo)=>{    
    await fetch(`http://localhost:4000/todos/${todo.id}`,{
      method: "DELETE",
    })

    setTodos(()=>{
      return todo.map((id)=>{
        todo.filter(()=>{
          id = todo.id;
        });
      });
    });
  };

  useEffect(()=>{
    const fetchlist = async ()=>{
      const res = await fetch('http://localhost:4000/todos');
      const data = await res.json();

      setTodos(data);
    };
    
    fetchlist();
  },[]);

  return (
    <>
      <div onClick={()=>{console.log(todos)}}>todolistPage</div>
      <ul className='flex justify-center gap-10'>
        {todos.map((todo)=>{
          return(
            <li key={todo.id}>
              <h1>{todo.title}</h1>
              <button onClick={()=>{handleComplete(todo)}} className='border-1'>
                {todo.isCompleted ? '완료' : '미완료'}
              </button>
              <button onClick={()=>{deleteItem(todo)}} className='border-1'>삭제</button>
            </li>
          );
        })}
      </ul>
    </>
  )
}

export default TodolistPage;