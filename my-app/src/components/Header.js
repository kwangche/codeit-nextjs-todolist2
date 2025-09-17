import Link from 'next/link'
import React from 'react'

const Header = () => {
  return (
    <div className='flex justify-between'>
      <div>Header</div>
      <div className='flex gap-5'>
        <Link href='todolist'>todolist</Link>
        <Link href='newTodo'>newTodo</Link>
      </div>
    </div>
  )
}

export default Header