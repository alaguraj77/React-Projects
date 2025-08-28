import { useState } from 'react'

export const UserDetails = () => {
    // const [name, setName] = useState("Ram");
    // const [age, setAge] = useState(23);


    /*Using Object Method*/
    const [user, setUser] = useState({ name: "ram", age: 56 });

    return (
        <>
            {/* <h1>User Details</h1>
            <h2>Name: {name}</h2>
            <h3>Age: {age}</h3>
            <button onClick={() => {
                { name == "Ram" ? setName("sam") : setName("ram") }
            }}>Change name</button>
            <button onClick={() => {
                { age == 23 ? setAge(24) : setAge(25) }
            }}>Change Age</button> */}




            {/* Using Object Method */}
            <h1>User Details</h1>
            <h2>Name: {user.name}</h2>
            <h3>Age: {user.age}</h3>
            <button onClick={() => {
                { setUser({ ...user, name: "sam" }) }
            }}>Change name</button>
            <button onClick={() => {
                { setUser({ ...user, age: 100 }) }
            }}>Change Age</button>
        </>
    )
}
