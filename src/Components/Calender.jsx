import React, { useState } from 'react'
import leftArrow from '../assets/arrow-left-circle.svg'
import rightArrow from '../assets/arrow-right-circle.svg'
import './Calendar.css'


const dayOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const Months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];


export const Calender = () => {

    const [selectedDate, setSelectedDate] = useState(new Date());


    const daysOfWeek = () => {
        const DaysArr = [];

        const FirstDay = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);//Sat Mar 01 2025

        const LastDay = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 0);//Mon Mar 31 2025

        for (let i = 0; i < FirstDay.getDay(); i++) {
            DaysArr.push(null);
        }

        for (let i = 1; i <= LastDay.getDate(); i++) {
            DaysArr.push(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), i));
        }
        return DaysArr;
    }
    daysOfWeek();


    function CurrentDate(date1, date2) {
        return date1.getFullYear() === date2.getFullYear() && date1.getMonth() === date2.getMonth() && date1.getDate() === date2.getDate()
    }

    const handleMonth = (e) => {
        // console.log(e.target.value);
        const newMonth = e.target.value;
        setSelectedDate(new Date(selectedDate.getFullYear(), newMonth, 1))
    }

    const handleYear = (e) => {
        const newYear = e.target.value;
        setSelectedDate(new Date(newYear, selectedDate.getMonth(), 1))
    }

    return (
        <>
            <div className="calendar-main">
                <div className="header">
                    <button style={{ background: "none", border: "none" }} onClick={() => {
                        setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1))
                    }}>
                        <img src={leftArrow} alt="" />
                    </button>
                    <select value={selectedDate.getMonth()} onChange={handleMonth}>
                        {Months.map((value, index) => (
                            <option key={index} value={index}>{value}</option>
                        ))}
                    </select>

                    <select value={selectedDate.getFullYear()} onChange={handleYear}>
                        {Array.from({ length: 10 }, (_, i) => selectedDate.getFullYear() - 5 + i).map((date, index) => (
                            <option key={index} value={date}>{date}</option>
                        ))}
                    </select>

                    
                    <button style={{ background: "none", border: "none" }} onClick={() => {
                        setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1))
                    }}>
                        <img src={rightArrow} alt="" />
                    </button>

                </div>
                <div className="day">
                    {dayOfWeek.map((value) => (
                        <div key={value}>{value}</div>
                    ))}
                </div>
                <div className="Dates">
                    {daysOfWeek().map((day, index) => (
                        <div key={index} className={day ? (CurrentDate(day, new Date()) ? "Date currentDate" : "Date") : "Empty"}>
                            {day ? day.getDate() : ""}
                        </div>
                    ))}
                </div>
                <div>

                </div>
            </div>
        </>
    )
}
