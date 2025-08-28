import React from 'react'
import './Advice.css'
import { useState } from 'react'
import { useEffect } from 'react';

export const Advice = () => {
    const [advice, setAdvice] = useState("");
    const [count, setCount] = useState(0);

    async function getAdvice() {
        const res = await fetch("https://api.adviceslip.com/advice");
        // console.log(res);
        const advice = await res.json();
        // console.log(advice);
        setAdvice(advice.slip.advice);
        // setCount(count + 1)  OR
        setCount((c) => c + 1);
    }

    // return (
    //     <>
    //         <h3>{advice}</h3>
    //         <button onClick={getAdvice}>Click Me</button>
    //         <h4>You have <b>{count}</b> pieces of advice</h4>
    //     </>
    // )

    //***********OR*******

    // useEffect(function () {
    //     getAdvice()
    // }, [])

    return (
        <>
            <h3>{advice}</h3>
            <button onClick={getAdvice}>Click Me</button>
            {/* <h4>You have <b>{count}</b> pieces of advice</h4> */}
            <CountOfAdvice count={count} />
        </>
    ) 
}

function CountOfAdvice(props) {
    return (
        <h4>You have <b>{props.count}</b> pieces of advice</h4>
    )
}
