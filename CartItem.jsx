import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './CartItem.css';

const CartItem = ({ onContinueShopping }) => {
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  // Calculate total amount for all products in the cart
  const calculateTotalAmount = () => {
    return cart.reduce((total, item) => {
      const unitPrice = parseFloat(item.cost.substring(1));
      return total + unitPrice * item.quantity;
    }, 0).toFixed(2);
  };

  // Calculate total cost based on quantity for an item
  const calculateTotalCost = (item) => {
    const unitPrice = parseFloat(item.cost.substring(1));
    return (unitPrice * item.quantity).toFixed(2);
  };

  const handleContinueShopping = (e) => {
    onContinueShopping(e);
  };

  const handleCheckoutShopping = () => {
    alert('Coming Soon! Functionality to be added for future reference.');
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  return (
    <div className="cart-container" style={{ maxWidth: '800px', margin: '30px auto', padding: '20px', textAlign: 'center' }}>
      <h2 style={{ color: 'black', marginBottom: '20px' }}>Total Cart Amount: ${calculateTotalAmount()}</h2>
      
      {cart.length === 0 ? (
        <p style={{ fontSize: '1.2rem', color: '#666', margin: '30px 0' }}>Your cart is currently empty.</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div className="cart-item" key={item.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #ccc', padding: '15px 0', gap: '20px' }}>
              <img className="cart-item-image" src={item.image} alt={item.name} style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: '8px' }} />
              
              <div className="cart-item-details" style={{ flex: 1, textAlign: 'left' }}>
                <div className="cart-item-name" style={{ fontSize: '1.3rem', fontWeight: 'bold' }}>{item.name}</div>
                <div className="cart-item-cost" style={{ color: '#555', margin: '5px 0' }}>Unit Price: {item.cost}</div>
                
                <div className="cart-item-quantity" style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '10px 0' }}>
                  <button
                    className="cart-item-button cart-item-button-dec"
                    onClick={() => handleDecrement(item)}
                    style={{ padding: '5px 12px', fontSize: '1rem', cursor: 'pointer' }}
                  >
                    -
                  </button>
                  <span className="cart-item-quantity-value" style={{ fontWeight: 'bold' }}>{item.quantity}</span>
                  <button
                    className="cart-item-button cart-item-button-inc"
                    onClick={() => handleIncrement(item)}
                    style={{ padding: '5px 12px', fontSize: '1rem', cursor: 'pointer' }}
                  >
                    +
                  </button>
                </div>

                <div className="cart-item-total" style={{ fontWeight: 'bold', color: '#2e7d32' }}>
                  Total: ${calculateTotalCost(item)}
                </div>
              </div>

              <button
                className="cart-item-delete"
                onClick={() => handleRemove(item)}
                style={{ backgroundColor: '#e74c3c', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="continue_shopping_btn" style={{ marginTop: '30px', display: 'flex', flexDirection: 'column', gap: '15px', alignItems: 'center' }}>
        <button
          className="get-started-button"
          onClick={handleContinueShopping}
          style={{ width: '250px' }}
        >
          Continue Shopping
        </button>
        <button
          className="get-started-button"
          onClick={handleCheckoutShopping}
          style={{ width: '250px', backgroundColor: '#2196F3' }}
        >
          Checkout
        </button>
      </div>
    </div>
  );
};

export default CartItem;
