import React from 'react'
import { FaRegCheckCircle } from "react-icons/fa";
import { FaTrash } from "react-icons/fa6";
import { FaRegCircle } from "react-icons/fa";


function TodoItem({ todo, toogle, deleteTodo }) {
    return (
        <div className='flex items-center gap-4 mb-2 p-3 bg-[#f5f4f4] rounded-lg border border-gray-200 hover:border-gray-400 transition-colors duration-300' onClick={() => toogle(todo.id)}>
            {todo.isCompleted ? (
                <FaRegCheckCircle className='text-[#009900] size-5' />
            ) : (
                <FaRegCircle className='text-[#3d1f0b] size-5' />
            )}
            <span className={todo.isCompleted ? 'line-through' : ''}>{todo.text}</span>
            <button className='ml-auto text-red-500 hover:text-red-700 hover:scale-125 transition-colors duration-300 size-5' onClick={(e) => {
                e.stopPropagation();
                deleteTodo(todo.id);
            }}>
                <FaTrash />
            </button>
        </div>
    )
}

export default TodoItem