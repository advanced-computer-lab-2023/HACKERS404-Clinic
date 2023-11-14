import React, { useState } from 'react';

const PaymentMethodSelection = ({ onSelectPaymentMethod }) => {
  const [paymentMethod, setPaymentMethod] = useState('');

  const handlePaymentMethodChange = (event) => {
    setPaymentMethod(event.target.value);
  };

  const handleConfirm = () => {
    onSelectPaymentMethod(paymentMethod);
  };

  return (
    <div>
      <h2>Select Payment Method:</h2>
      <div>
        <label>
          <input
            type="radio"
            value="creditCard"
            checked={paymentMethod === 'creditCard'}
            onChange={handlePaymentMethodChange}
          />
          Credit Card
        </label>
      </div>
      <div>
        <label>
          <input
            type="radio"
            value="wallet"
            checked={paymentMethod === 'wallet'}
            onChange={handlePaymentMethodChange}
          />
          Wallet
        </label>
      </div>
      <button onClick={handleConfirm}>Confirm</button>
    </div>
  );
};

export default PaymentMethodSelection;