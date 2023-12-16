import React, { useState } from 'react';
import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import WalletIcon from '@mui/icons-material/Wallet';


const PaymentMethodSelection = ({ onSelectPaymentMethod }) => {
  const [paymentMethod, setPaymentMethod] = useState('');

  const handlePaymentMethodChange = (event) => {
    setPaymentMethod(event.target.value);
  };

  const handleConfirm = () => {
    onSelectPaymentMethod(paymentMethod);
  };

  return (
    <div style={{ flex: '1', textAlign: 'center', backgroundColor: 'white', borderRadius: '5px', border: '2px solid black', padding: '70px 20px 80px', marginRight: '15px'  }}>
       <ShoppingCartCheckoutIcon style={{ fontSize: 40, color: '#000000' }} />
      <h4>Select Payment Method:</h4>
      <div style={{ marginBottom: '10px' }}>
        <label>
          <input
            type="radio"
            value="creditCard"
            checked={paymentMethod === 'creditCard'}
            onChange={handlePaymentMethodChange}
          />
          <CreditCardIcon style={{ fontSize: 20, color: 'black', marginLeft: '5px', marginRight: '5px', verticalAlign: 'middle' }} />
          Credit Card
        </label>
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label>
          <input
            type="radio"
            value="wallet"
            checked={paymentMethod === 'wallet'}
            onChange={handlePaymentMethodChange}
          />
          <WalletIcon style={{ fontSize: 20, color: 'black', marginLeft: '5px', marginRight: '5px', verticalAlign: 'middle' }} />
          Wallet
        </label>
      </div>
      <button 
        onClick={handleConfirm} 
        style={{
          backgroundColor: '#000000',
          color: 'white',
          padding: '10px',
          borderRadius: '5px',
          border: 'none',
          cursor: 'pointer',
          transition: 'transform 0.3s ease',
          width: '150px',  // Increased width as per the edit instructions
        }}
        onMouseOver={(e) => {
          e.target.style.transform = 'scale(1.1)';
        }}
        onMouseOut={(e) => {
          e.target.style.transform = 'scale(1)';
        }}
      >
        Confirm
      </button>
    </div>
  );
};

export default PaymentMethodSelection;