import React, { useState } from 'react'
import './Bmi.css'

export const BmiCalclutor = () => {

    const [height, setHeight] = useState('');
    const [Weight, setWeight] = useState('');
    const [bmi, setBmi] = useState(null);
    const [bmiStatus, SetBmiStatus] = useState('');


    const [error, setErrorMessage] = useState("");


    function CalclulateBmi() {
        const heightMeter = height / 100;
        const ConvertBmi = Weight / (heightMeter * heightMeter);


        const heightnumeric = /^\d+$/.test(height);
        const weightnumeric = /^\d+$/.test(Weight);

        if (heightnumeric && weightnumeric) {
            setBmi(ConvertBmi.toFixed(2));

            if (ConvertBmi < 18.5) {
                SetBmiStatus("Under Weight");
            }
            else if (ConvertBmi >= 18.5 && ConvertBmi < 24.9) {
                SetBmiStatus("Normal Weight");
            }
            else if (ConvertBmi > 25 && ConvertBmi < 29.9) {
                SetBmiStatus("Over Weight");
            }
            else {
                SetBmiStatus("Obese");
            }
            setErrorMessage("");
        }
        else {
            setErrorMessage("Please enter the numeric value");
        }

    }


    return (
        <>
            <div className="app-container">
                <div className="img-container">

                </div>
                <div className="bmi-container">
                    <h3>Bmi Calclulator</h3>

                    {error && <p style={{ color: "red" }}>{error}</p>}

                    <div className="input-container">
                        <label htmlFor="height">Height(CM):</label>
                        <input type="text" name="" id="height" value={height} onChange={(e) => {
                            setHeight(e.target.value)
                        }} />
                    </div>
                    <div className="input-container">
                        <label htmlFor="weight">Weight(KG):</label>
                        <input type="text" id='height' value={Weight} onChange={(e) => {
                            setWeight(e.target.value)
                        }} />
                    </div>
                    <button onClick={CalclulateBmi}>Calclulate Bmi</button>

                    {bmi && bmiStatus && <div className="bmi-status-container">
                        <div className="bmi-value">{bmi}</div>
                        <div className="bmi-status">{bmiStatus}</div>
                    </div>}
                </div>
            </div>

        </>
    )
}
