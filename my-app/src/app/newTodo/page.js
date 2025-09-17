import React, { useState } from 'react'

const NewTodoPage = () => {
  
  const [title, setTitle] = useState('');

  const inputTitle = (e)=>{
    setTitle(e.target.value);
  };

  const submitTitle = (e)=>{
    e.preventDefault();

    const fetchTitle = fetch();
  };

  return (
    <>
      <div>newTodoPage</div>
      <form onSubmit={submitTitle}>
        <input onChange={inputTitle} value={title}/>
        <button type='submit'>추가</button>
      </form>
    </>
  )
}

export default NewTodoPage