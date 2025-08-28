//https://api.exchangerate-api.com/v4/latest/USD

import React, { useEffect, useState } from 'react'
import './Currency.css'
import axios from 'axios';

export const Currency = () => {

    const [amount, setAmount] = useState(1);
    const [fromCurrency, setFromCurrency] = useState("USD");
    const [toCurrency, setToCurrency] = useState("INR");
    const [ConvertCurrency, setConvertCurrency] = useState(null);

    const [exchanageAmount, setExchangeAmount] = useState();




    useEffect(() => {
        const fecthApi = async () => {
            const url = `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`;
            try {
                const response = await axios.get(url);
                setExchangeAmount(response.data.rates[toCurrency]);//87.66
            } catch (error) {
                console.log("Error to fetch currency api");
            }
        }
        fecthApi();
    }, [fromCurrency, toCurrency]);

    useEffect(() => {
        if (exchanageAmount !== null) {
            setConvertCurrency((amount * exchanageAmount).toFixed(2))
        }

    })



    function handleFromCurrency(e) {
        setFromCurrency(e.target.value);
    }
    function handleToCurrency(e) {
        setToCurrency(e.target.value);
    }
    function handleAmount(e) {
        const value = parseFloat(e.target.value);
        setAmount(isNaN(value) ? 0 : value);
    }

    useEffect(() => {
        setConvertCurrency(amount * toCurrency)//1*87.66
    }, [amount, exchanageAmount])



    return (
        <>
            <div className="app-container">
                <div className="img-container">

                </div>
                <div className="input-container">
                    <label htmlFor="Amount">Amount</label>
                    <input type="number" name="" id="Amount" value={amount} onChange={handleAmount} />
                </div>
                <div className="input-container">
                    <label htmlFor="fromCurrency">From Currency</label>
                    <select name="" id="fromCurrency" value={fromCurrency} onChange={handleFromCurrency}>
                        <option value="INR">IND-Indian Currency</option>
                        <option value="USD">USA-United States Dollar</option>
                        <option value="EUR">EUR-Euro</option>
                        <option value="GBP">GBP-British Pound</option>
                        <option value="JPY">JPY-Japanese Yen</option>
                        <option value="CAD">CAD-Canadian Dollar</option>
                        <option value="AUD">AUD-Australian Dollar</option>
                    </select>
                </div>
                <div className="input-container">
                    <label htmlFor="toCurrency">To Currency</label>
                    <select name="" id="toCurrency" value={toCurrency} onChange={handleToCurrency}>
                        <option value="INR">IND-Indian Currency</option>
                        <option value="USD">USA-United States Dollar</option>
                        <option value="EUR">EUR-Euro</option>
                        <option value="GBP">GBP-British Pound</option>
                        <option value="JPY">JPY-Japanese Yen</option>
                        <option value="CAD">CAD-Canadian Dollar</option>
                        <option value="AUD">AUD-Australian Dollar</option>
                    </select>
                </div>
                <div className="status-container">
                    <div className="status">{amount}{fromCurrency} it's equallant to {ConvertCurrency}{toCurrency}</div>
                </div>
            </div>
        </>
    )
}
