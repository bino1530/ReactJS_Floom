// components/QuantitySelector.js
import React, { useState } from 'react';

const QuantitySelector = ({ initialQuantity, onChange }) => {
  const [quantity, setQuantity] = useState(initialQuantity);

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
      onChange(quantity - 1); // Thông báo sự thay đổi cho component cha
    }
  };

  const increaseQuantity = () => {
    setQuantity(quantity + 1);
    onChange(quantity + 1); // Thông báo sự thay đổi cho component cha
  };

  return (
    <div className="quantity-wrapper">
      <button className="qty-btn minus" onClick={decreaseQuantity}>-</button>
      <input className="qty-input" type="number" value={quantity} min={1} readOnly />
      <button className="qty-btn plus" onClick={increaseQuantity}>+</button>
    </div>
  );
};

export default QuantitySelector;
