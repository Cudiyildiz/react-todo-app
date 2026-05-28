import React, { useState, useEffect } from 'react'
import { FaClipboardList } from "react-icons/fa";
import TodoItem from './TodoItem';

export default function Todo() {

    const [todos, setTodos] = React.useState(localStorage.getItem("todos") ? JSON.parse(localStorage.getItem("todos")) : []);
    const data = React.useRef();
    const addTodo = () => {
        const inputText = data.current.value.trim();
        if (inputText === "") return null;

        const newTodo = {
            id: todos.length + 1,
            text: inputText,
            isCompleted: false,
        };
        setTodos((prev) => [...prev, newTodo]);
        data.current.value = "";
    };
    const toogle = (id) => {
        setTodos((prevTodos) => {
            return prevTodos.map((todo) => {
                if (todo.id === id) {
                    return { ...todo, isCompleted: !todo.isCompleted }
                }
                return todo;
            })
        })
    }
    const deleteTodo = (id) => {
        setTodos((prevTodos) => {
            return prevTodos.filter(todo => todo.id !== id);
        })
    }

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);
    return (

        <div className='place-self-center bg-[#fff] w-[450px] h-[600px] p-12 rounded-4xl '>

            {/* Başlık Kısmı */}
            <div className="flex flex-col items-center justify-start">
                <h1 className='text-3xl font-bold text-center mb-4 tracking-wide flex items-center justify-center gap-4'> <FaClipboardList />Todo App
                </h1>
                <div className="bg-amber-950 w-[200px] h-1 "></div>
            </div>
            {/* Arama Kısmı */}
            <div className="flex items-center justify-center mt-8">
                <input
                    ref={data}
                    type="text" placeholder='Yeni Not Ekle' className='w-[300px] h-10 rounded-lg px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-950' />
                <button onClick={addTodo} className='ml-4 bg-amber-950 text-white px-4 py-2 rounded-lg hover:bg-amber-800 transition-colors duration-300'>Ekle</button>
            </div>
            {/* Not Listesi Kısmı */}
            <div className="mt-4 h-[350px] overflow-y-auto custom-scrollbar px-1 rounded-lg scrollbar-thumb-amber-900 scrollbar-thumb-rounded-lg scrollbar-track-gray-100 scrollbar-track-rounded-lg">
                {
                    todos.map((todo) => (
                        <TodoItem todo={todo} toogle={toogle} deleteTodo={deleteTodo} key={todo.id} />
                    ))}
            </div>
            {
                todos.filter(todo => todo.isCompleted).length > 0 && (
                    <div className="flex items-center justify-center">
                        <button className="mt-4 text-center text-gray-500 hover:text-gray-700 hover:scale-105 transition-colors duration-300" onClick={() => {
                            setTodos(todos.filter(todo => !todo.isCompleted));
                        }}>
                            Tamamlananları Sil
                        </button>
                    </div>
                )
            }
        </div >
    )
}