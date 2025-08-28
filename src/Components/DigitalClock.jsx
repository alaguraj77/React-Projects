import React, { useEffect, useState } from 'react'
import './DigitalClock.css'

export const DigitalClock = () => {

    const [time, setTime] = useState(new Date());


    useEffect(() => {
        setInterval(() => {
            const timer = setTime(new Date());
            return () => clearInterval(timer);
        }, 1000)
    }, [])

    function setZeroPrefix(hour) {
        return hour < 10 ? `0${hour}` : hour;
    }

    function setZeroHours(num) {
        return num == 0 ? `12` : num > 12 ? num - 1 : num;
    }

    function setAMPM(AMPM) {
        return AMPM < 12 ? 'AM' : 'PM';
    }

    function fromdate(date) {
        var options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }

        return date.toLocaleString(undefined, options);
    }

    return (
        <>
            <div className="overall-Container">
                <div className="app-container">
                    <h1>Digital Clock</h1>
                    <h1>{setZeroHours(setZeroPrefix((time.getHours())))}:
                        {setZeroPrefix(time.getMinutes())}:
                        {setZeroPrefix(time.getSeconds())}
                        <span>{setAMPM(time.getHours())}</span>
                    </h1>
                    <h1>{fromdate(time)}</h1>
                </div>
            </div>
        </>
    )
}
