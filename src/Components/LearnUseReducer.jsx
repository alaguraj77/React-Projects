import React, { useReducer } from 'react'

const initialState = [];

const reducer = (state, action) => {
    switch (action.type) {
        case "ADD_TASK":
            return [...state, { id: state.length, name: action.payload }];
        case "DELETE_TASK":
            return state.filter((item) => item.id !== action.payload)
        default:
            return state;
    }
}


export const LearnUseReducer = () => {

    const [todo, dispacth] = useReducer(reducer, initialState);



    function addTask(e) {
        if (e.key === "Enter") {
            dispacth({ type: "ADD_TASK", payload: e.target.value })
        }
    }
    function deleteTask(id) {
        dispacth({ type: "DELETE_TASK", payload: id })
    }

    return (
        <>
            <h4>Task Length {todo.length}</h4>
            <input type="text" onKeyDown={addTask} />
            <ul>
                {todo.map((value) => (
                    <li key={todo.id}>{value.name}
                        <button onClick={() => deleteTask(value.id)}>DELETE</button></li>

                ))}
            </ul>
        </>
    )
}

