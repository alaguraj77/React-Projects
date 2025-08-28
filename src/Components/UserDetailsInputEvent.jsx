import React, { useState } from 'react'

export const UserDetailsInputEvent = () => {

    const [user, setUser] = useState({ fname: "Ram", lname: "Kumar", age: 19 });
    // function onChangeName(e) {
    //     // alert(e.target.value);
    //     // const ff = { ...user };
    //     // ff.name = e.target.value;
    //     // setUser(ff);


    //     // Method Two

    //     setUser((oldState) => {
    //         return { ...oldState, name: e.target.value }
    //     })

    // }
    // function onChangeAge(e) {
    //     // alert(e.target.value);
    //     // const gg = { ...user };
    //     // gg.age = e.target.value;
    //     // setUser(gg);


    //     // Method Two
    //     setUser((oldState) => {
    //         return { ...oldState, age: e.target.value }
    //     })
    // }


    function onChange(e) {
        setUser((oldstate) => {
            return { ...oldstate, [e.target.name]: e.target.value }
        })
    }


    return (
        <>


            {/* <form>
                <h1>{user.name}</h1>
                <h1>{user.age}</h1>
                <input type="text" placeholder='Enter the name' value={user.name} onChange={onChangeName} />
                <input type="number" placeholder='Enter the name' value={user.age} onChange={onChangeAge} />
            </form> */}


            <form>
                <h1>{user.fname} {user.lname},{user.age}</h1>

                <input type="text" placeholder='Enter the name' name='fname' value={user.fname} onChange={onChange} />
                <input type="text" placeholder='Enter the name' name='lname' value={user.lname} onChange={onChange} />
                <input type="number" placeholder='Enter the name' name='age' value={user.age} onChange={onChange} />

            </form>

        </>
    )
}
