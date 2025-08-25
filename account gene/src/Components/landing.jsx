import React, { useState } from 'react';

const Landing = () => {
    const [accountNumber, setAccountNumber] = useState('Click the button to generate an account number');

    const generateAccountNumber = () => {
        const part1 = Math.floor(1000 + Math.random() * 9000);
        const part2 = Math.floor(100 + Math.random() * 900);
        const part3 = Math.floor(100 + Math.random() * 900);
        const newAccountNumber = `${ part1 }- ${ part2 }-${part3}`;
        setAccountNumber(newAccountNumber);
    };

    return (
        <>
            <div className="container">
                <div className="logo">
                    <h1>TAOFEEQ GT</h1>
                    <p>Generate unique account numbers instantly</p>
                </div>

                <div className="display-area">
                    {accountNumber}
                </div>

                <button className="generate-btn" onClick={generateAccountNumber}>
                    Generate Account Number
                </button>

                <p className="instructions">
                    Each click generates a new, unique account number
                </p>
            </div>
        </>
    );
};

export default Landing;