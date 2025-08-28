import React, { useState } from 'react'
import './StrongPassword.css'

export const StrongPassword = () => {

    const [lengthh, setLength] = useState(8);
    const [upperCase, setUpperCase] = useState(true);
    const [lowerCase, setLowerCase] = useState(true);
    const [number, setNumber] = useState(true);
    const [specialCharectors, setSpecialCharectors] = useState(true);
    const [genratePassword, setgenratePassword] = useState("");

    function GenratePassword() {
        let charset = "";

        if (upperCase) charset += "ABCDEFGHIJKLMNOPQURSTUVWXYZ";
        if (lowerCase) charset += "abcdefghijklmnopqrstuvwxyz";
        if (number) charset += "0123456789";
        if (specialCharectors) charset += "~!@#$%^&*()|}{\/<>,.''";



        let password = "";

        for (let i = 0; i < lengthh; i++) {

            const rondomindex = Math.floor(Math.random() * charset.length);
            password += charset[rondomindex];
        }
        setgenratePassword(password);



    }
    function clipboard() {
        navigator.clipboard.writeText(genratePassword);
        alert("Successfully Copied");
    }






    return (
        <>
            <div className="app-container">
                <h1>Strong Password Suggest</h1>
                <input type="number" id="" value={lengthh} onChange={(e) => {
                    setLength(e.target.value)
                }} />
                <div className="checkbox-container">
                    <div className="inputs">
                        <input type="checkbox" id="Upper" checked={upperCase} onChange={(e) => {
                            setUpperCase(e.target.checked)
                        }} />
                        <label htmlFor="Upper">Include Uppercase</label>
                    </div>

                    <div className="inputs">
                        <input type="checkbox" id="Lower" checked={lowerCase} onChange={(e) => {
                            setLowerCase(e.target.checked)
                        }} />
                        <label htmlFor="Lower">Include LowerCase</label>
                    </div>


                    <div className="inputs">
                        <input type="checkbox" id="Number" checked={number} onChange={(e) => {
                            setNumber(e.target.checked)
                        }} />
                        <label htmlFor="Number">Include Numbers</label>
                    </div>


                    <div className="inputs">
                        <input type="checkbox" id="Special" checked={specialCharectors} onChange={(e) => {
                            setSpecialCharectors(e.target.checked)
                        }} />
                        <label htmlFor="Special">Include SpecialCharectors</label>
                    </div>
                </div>

                <button className="genrate" onClick={GenratePassword}>Genrate Password</button>


                <div className="output-container">
                    <input type="text" id="" readOnly value={genratePassword} />
                    <button onClick={clipboard}>Copy</button>
                </div>

            </div>

        </>
    )
}
