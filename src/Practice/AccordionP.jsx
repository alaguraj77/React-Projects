import React, { useState } from 'react';
import './AccordionP.css';
import { data } from './records.js';

export const AccordionP = () => {
    const [records, setRecords] = useState('');

    return (
        <>
            <h1>Filter Table</h1>
            <input
                type='text'
                placeholder='Search by first name...' className='form-control my-2'
                onChange={(e) => setRecords(e.target.value.toLowerCase())}
            />

            <table className='table table-bordered table-striped'>
                <thead>
                    <tr>
                        <td>Name</td>
                        <td>Last Name</td>
                        <td>Email</td>
                        <td>Phone</td>
                    </tr>
                </thead>
                <tbody>
                    {data.filter((item) => {
                        return records === "" ? item : item.first_name.toLowerCase().includes(records) || item.last_name.toLowerCase().includes(records) || item.email.toLowerCase().includes(records) || item.phone.toLowerCase().includes(records)
                    }).map((item, index) => (
                        <tr key={index}>
                            <td>{item.first_name}</td>
                            <td>{item.last_name}</td>
                            <td>{item.email}</td>
                            <td>{item.phone}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
};
