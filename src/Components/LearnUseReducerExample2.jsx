import React, { useState } from 'react'

export const LearnUseReducerExample2 = () => {

    const [items, setItems] = useState([]);


    const addTask = (name) => {
        setItems([...items, { id: Date.now(), name: name }])
    }

    const deleteTask = (id) => {
        setItems(items.filter((item) => item.id !== id))

    }

    const removeTask = (id, updatedName) => {
        setItems(items.map((item) => (item.id === id ? { ...item, name: updatedName } : item)))
    }


    return (
        <>
            <h1>Add Task Using Use State</h1>
            <button onClick={() => addTask(prompt("Enter the Name"))}>Add Task</button>
            <ul>
                {items.map((item) =>
                    <li key={item.id}>{item.name}
                        <button onClick={() => deleteTask(item.id)}>Delete</button>
                        <button onClick={() => removeTask(item.id, prompt("Enter the updated name", item.name))}>Update</button>
                    </li>)}
            </ul>
        </>
    )
}
