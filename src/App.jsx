import React, { useState } from "react";
import "./App.css";

function App() {
  const products = [
    { id: 1, name: "Cake", price: 250 },
    { id: 2, name: "Pizza", price: 300 },
    { id: 3, name: "Burger", price: 150 },
    { id: 4, name: "Sandwich", price: 120 }
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const itemExists = cart.find(item => item.id === product.id);

    if (itemExists) {
      setCart(
        cart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const increaseQty = (id) => {
    setCart(
      cart.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="container">
      <h1>Mini E-Commerce Cart</h1>

      <div className="products">
        {products.map(product => (
          <div className="card" key={product.id}>
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div className="cart">
        <h2>Shopping Cart</h2>

        {cart.length === 0 ? (
          <p>Cart is Empty</p>
        ) : (
          cart.map(item => (
            <div className="cart-item" key={item.id}>
              <h4>{item.name}</h4>

              <p>
                ₹{item.price} × {item.quantity}
              </p>

              <div className="buttons">
                <button onClick={() => increaseQty(item.id)}>+</button>
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <button onClick={() => removeItem(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))
        )}

        <h3>Total Price: ₹{totalPrice}</h3>
      </div>
    </div>
  );
}

export default App;