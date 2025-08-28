import React, { useEffect, useState } from 'react'
import { use } from 'react'

export const UEffect = () => {

    const [count, SetcountIncrease] = useState(0);
    const [times, setTimes] = useState(0);



    function CountIncrease() {
        SetcountIncrease(count + 1);
    }

    function CountDecrease() {
        SetcountIncrease(count - 1);
    }

    function TimesIncrease() {
        setTimes(times + 1);
    }

    //On Mount
    // useEffect(() => {
    //     console.log("On Mount");
    // });

    //On Mount only one time Becasue of Dependence Array
    // useEffect(() => {
    //     console.log("On Mount and Array");
    // },[]);



    //On Mount only one time Becasue of Dependence Array and use State
    // useEffect(() => {
    //     console.log("On Mount and Array");
    // }, [count]);

    // useEffect(() => {
    //     console.log("Mount");
    //     return () => console.log("UnMount");
    // });
    // useEffect(() => {
    //     console.log("Mount");
    //     return () => console.log("UnMount");
    // },[count]);

    // useEffect(() => {
    //     const random = Math.floor(Math.random() * 1000);
    //     setInterval(() => {
    //         console.log(`${random} Re-Render`)
    //     }, 1000)
    // });


    useEffect(() => {
        const random = Math.floor(Math.random() * 1000);
        const times = setInterval(() => {
            console.log(`${random} Re-Render`)
        }, 1000)

        return () => clearInterval(times);
    });

    return (
        <>
            <h1>Count:{count}</h1>
            <h1>Times:{times}</h1>
            <button onClick={CountIncrease}>Count +</button>
            <button onClick={CountDecrease}>Count -</button>
            <button onClick={TimesIncrease}>Times +</button>
        </>
    )
}
