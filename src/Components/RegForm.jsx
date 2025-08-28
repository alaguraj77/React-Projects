import React, { useState } from 'react'


export const RegForm = () => {
    const [user, setuser] = useState(
        { name: "Ram Kumar", age: 23, gender: "Male", isMarried: true, country: "india", bio: "Write about something" }
    )

    function ChangeHandler(e) {
        const ff = e.target.name;  // Correct variable name
        const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
        setuser({ ...user, [ff]: value });
    }

    return (
        <>
            <table>
                <tbody>
                    <tr>
                        <td>Name</td>
                        <td>{user.name}</td>
                    </tr>
                    <tr>
                        <td>Age</td>
                        <td>{user.age}</td>
                    </tr>
                    <tr>
                        <td>Gender</td>
                        <td>{user.gender}</td>
                    </tr>
                    <tr>
                        <td>Marital Status</td>
                        <td>{user.isMarried ? "Married" : "UnMarried"}</td>
                    </tr>
                    <tr>
                        <td>Country</td>
                        <td>{user.country}</td>
                    </tr>
                    <tr>
                        <td>Bio</td>
                        <td>{user.bio}</td>
                    </tr>
                </tbody>

            </table>
            <form>
                <input type="text" name='name' placeholder='Enter Your Name' value={user.name} onChange={ChangeHandler} />
                <input type="number" name='age' placeholder='Enter Your Age' value={user.age} onChange={ChangeHandler} />
                <div className="form">
                    <label htmlFor="Name">
                        <input type="radio" name='gender' checked={user.gender == "Male"} onChange={ChangeHandler} value="Male" />
                        Male</label>
                    <label htmlFor="">
                        <input type="radio" name='gender' checked={user.gender == "FeMale"} onChange={ChangeHandler} value="FeMale" />
                        Female</label>
                    <label htmlFor="">
                        <input type="checkbox" name='isMarried' checked={user.isMarried} onChange={ChangeHandler} />
                        IsMarried
                    </label>
                    <div>
                        <label htmlFor="">Select Your country:</label>
                        <select name="country" id="" value={user.country} onChange={ChangeHandler}>
                            <option value="india">India</option>
                            <option value="USA">USA</option>
                            <option value="England">England</option>
                        </select>
                    </div>
                    <textarea name="bio" id="" rows={10} cols={20} placeholder='Write Something' value={user.bio} onChange={ChangeHandler}></textarea>
                </div>
            </form>
        </>
    )
}
