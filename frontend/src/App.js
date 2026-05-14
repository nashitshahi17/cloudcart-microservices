import React, { useEffect, useState } from 'react';
import './App.css';

function App() {

  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {

    fetch('http://localhost:3000/users')
      .then(res => res.json())
      .then(data => setUsers(data));

    fetch('http://localhost:3000/products')
      .then(res => res.json())
      .then(data => setProducts(data));

    fetch('http://localhost:3000/orders')
      .then(res => res.json())
      .then(data => setOrders(data));

  }, []);

  return (
    <div className="app">

      <h1 className="title">🛒 CloudCart Microservices App</h1>

      <div className="section">

        <h2>👤 Users</h2>

        <div className="card-container">
          {users.map((user, index) => (
            <div className="card" key={index}>
              <h3>{user.name}</h3>
            </div>
          ))}
        </div>

      </div>

      <div className="section">

        <h2>📦 Products</h2>

        <div className="card-container">
          {products.map((product, index) => (
            <div className="card product-card" key={index}>
              <h3>{product.name}</h3>
              <p className="price">₹{product.price}</p>
            </div>
          ))}
        </div>

      </div>

      <div className="section">

        <h2>🧾 Orders</h2>

        <div className="card-container">
          {orders.map((order, index) => (
            <div className="card order-card" key={index}>
              <h3>Order #{order.orderId}</h3>
              <p>{order.product}</p>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}

export default App;