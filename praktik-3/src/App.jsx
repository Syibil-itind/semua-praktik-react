import React, { useState } from 'react';
import './App.css';

// Import komponen
import Header from './components/Header/Header';
import UserCard from './components/UserCard/UserCard';
import ProductList from './components/ProductList/ProductList';
import Button from './components/Button/Button';
import adminAvatar from './assets/admin.png';
import sybilAvatar from './assets/sybil.png';
import miyabiAvatar from './assets/miyabi.png';
import wiseAvatar from './assets/wise.png';
import asusImage from './assets/asus.png';
import samsungImage from './assets/samsung.png';
import bukuImage from './assets/buku.png';
import mouseImage from './assets/mouse.png';
import otherImage from './assets/other.png'; 


function App() {
  const [currentUser, setCurrentUser] = useState({
    name: 'Admin',
    avatar: adminAvatar 
  });

  // State untuk data users
  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'Sybil Auzi',
      email: 'saibil1492@gmail.com',
      role: 'Admin',
      avatar: sybilAvatar, // <-- 2. GUNAKAN VARIABEL
      isActive: true
    },
    {
      id: 2,
      name: 'Hoshino Miyabi',
      email: 'miyabi170@gmail.com',
      role: 'User',
      avatar: miyabiAvatar, // <-- 2. GUNAKAN VARIABEL
      isActive: true
    },
    {
      id: 3,
      name: 'Wise',
      email: 'phaeton@gmail.com',
      role: 'Moderator',
      avatar: wiseAvatar, // <-- 2. GUNAKAN VARIABEL
      isActive: false
    }
  ]);

  // State untuk data products
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Laptop ASUS VivoBook',
      price: 8500000,
      category: 'Electronics',
      image: asusImage, // <-- 2. GUNAKAN VARIABEL
      stock: 5
    },
    {
      id: 2,
      name: 'Smartphone Samsung A54',
      price: 4200000,
      category: 'Electronics',
      image: samsungImage, // <-- 2. GUNAKAN VARIABEL
      stock: 0
    },
    {
      id: 3,
      name: 'Buku Pemrograman React',
      price: 150000,
      category: 'Books',
      image: bukuImage, // <-- 2. GUNAKAN VARIABEL
      stock: 10
    },
    {
      id: 4,
      name: 'Mouse Wireless Logitech',
      price: 350000,
      category: 'Electronics',
      image: mouseImage, // <-- 2. GUNAKAN VARIABEL
      stock: 15
    }
  ]);

  // Handler functions
  const handleEditUser = (userId) => {
    alert(`Edit user dengan ID: ${userId}`);
  };

  const handleDeleteUser = (userId) => {
    setUsers(users.filter(user => user.id !== userId));
  };

  const handleAddToCart = (product) => {
    alert(`Menambahkan ${product.name} ke keranjang`);
  };

  const handleAddNewUser = () => {
    const newUser = {
      id: users.length + 1,
      name: `User Baru ${users.length + 1}`,
      email: `user${users.length + 1}@example.com`,
      role: 'User',
      avatar: sybilAvatar, // <-- 2. GUNAKAN VARIABEL
      isActive: true
    };
    setUsers([...users, newUser]);
  };

  const handleAddNewProduct = () => {
    const newProduct = {
      id: products.length + 1,
      name: `Produk Baru ${products.length + 1}`,
      price: Math.floor(Math.random() * 1000000) + 100000,
      category: 'Other',
      image: otherImage, // <-- 2. GUNAKAN VARIABEL
      stock: Math.floor(Math.random() * 20)
    };
    setProducts([...products, newProduct]);
  };

  // Return JSX (Tidak perlu diubah)
  return (
    <div className="App">
      <Header
        title="Demo Komponen React dengan Props"
        subtitle="Pemrograman Web Modern - Pertemuan 3"
        user={currentUser}
      />
      
      <main className="App-main">
        <section className="section">
          <div className="section-header">
            <h2>Manajemen Pengguna ({users.length} users)</h2>
            <Button
              variant="success"
              onClick={handleAddNewUser}
            >
              + Tambah User
            </Button>
          </div>
          
          <div className="users-grid">
            {users.map(user => (
              <UserCard
                key={user.id}
                user={user}
                onEdit={handleEditUser}
                onDelete={handleDeleteUser}
              />
            ))}
          </div>
        </section>
        
        <section className="section">
          <div className="section-header">
            <h2>Katalog Produk</h2>
            <Button
              variant="primary"
              onClick={handleAddNewProduct}
            >
              + Tambah Produk
            </Button>
          </div>
          <ProductList
            products={products}
            onAddToCart={handleAddToCart}
          />
        </section>
      </main>
    </div>
  );
}

export default App;