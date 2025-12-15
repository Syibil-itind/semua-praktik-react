// File: src/App.jsx (Final)
import React, { useState } from 'react';
import './App.css';
import UserProfile from './components/UserProfile';
import ProductCard from './components/ProductCard'; // <-- Impor komponen baru

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const userData = {
    name: "Sybil Auzi",
    email: "saibil1492@gmail.com",
    avatar: "/vite.svg",
    joinDate: "2025-10-15"
  };

  // Latihan Mandiri
  const product1 = { name: "Laptop Impian Zephyrus G16", price: 15000000, isAvailable: true };
  const product2 = { name: "Mouse Ignix", price: 350000, isAvailable: false };

  return (
    <div className="App">
      <h1>Demo JSX dan Rendering</h1>

      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? 'Logout' : 'Login'}
      </button>

      <UserProfile user={userData} isLoggedIn={isLoggedIn} />

      <div style={{
        padding: '20px',
        margin: '10px 0',
        backgroundColor: isLoggedIn ? '#d4edda' : '#f8d7da',
        border: `2px solid ${isLoggedIn ? '#c3e6cb' : '#f5c6cb'}`,
        borderRadius: '5px'
      }}>
        <p>Status: {isLoggedIn ? 'Berhasil login' : 'Belum login'}</p>
      </div>

      <hr />

      <h2>Produk Kami</h2>
      
      <ProductCard 
        name={product1.name} 
        price={product1.price} 
        isAvailable={product1.isAvailable} 
      />
      
      <ProductCard 
        name={product2.name} 
        price={product2.price} 
        isAvailable={product2.isAvailable} 
      />
      
    </div>
  );
}

export default App;