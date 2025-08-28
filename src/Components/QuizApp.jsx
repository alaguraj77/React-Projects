import React, { useState } from 'react'
import './QuizApp.css'
import Data from '../QuizAppJsonData.json'
import { useEffect } from 'react';

export const QuizApp = () => {
    const [currentQus, setCurrentQus] = useState(0);
    const [showScore, setShowScore] = useState(false);
    const [score, setScroe] = useState(0);
    const [seconds, setSeconds] = useState(10);


    useEffect(() => {
        let intervel;
        if (seconds > 0 && !showScore) {
            intervel = setInterval(() => {
                setSeconds((decreaseSeconds) => decreaseSeconds - 1)
            }, 1000)
        }
        else {
            clearInterval(intervel)
        }
        return () => clearInterval(intervel);
    }, [seconds, showScore])


    function handleOptions(options) {
        if (options === Data[currentQus].CorrectAnswer) {
            setScroe((prevScore) => prevScore + 1);
        }
        if (currentQus < Data.length - 1) {
            setCurrentQus((nextQus) => nextQus + 1);
            setSeconds(10);
        }
        else {
            setShowScore(true);
        }
    }




    function restartQuiz() {
        setShowScore(false);
        setCurrentQus(0);
        setScroe(0);
        setSeconds(10);
    }

    return (
        <>
            <div className="quiz-container">
                {showScore ? (<div className="score-container">
                    <h1>Your Score</h1>
                    <h4>Marks {score}/{Data.length}</h4>
                    <button onClick={restartQuiz}>Restart</button>
                </div>) : (<div className="qustions-container">
                    <h3>Qustion {currentQus + 1}</h3>
                    <h1>{Data[currentQus].Qustion}</h1>
                    <div className="options">
                        {Data[currentQus].Answers.map((value, index) => (
                            <button key={index} onClick={() => {
                                handleOptions(value)
                            }}>{value}</button>
                        ))}
                    </div>
                    <div className="seconds">{seconds}s</div>
                </div>)}

            </div>
        </>
    )
}
