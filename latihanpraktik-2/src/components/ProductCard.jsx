import React from 'react';

const ProductCard = ({ name, price, isAvailable }) => {

  // Fungsi untuk memformat harga 
  const formatPrice = (value) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);
  };

  return (
    <>
      <div className="product-card" style={{border: '1px solid #ccc', padding: '10px', margin: '10px 0', borderRadius: '5px'}}>
        <h3>{name}</h3>
        {isAvailable ? (
          // Jika available, tampilkan harga normal 
          <p className="price">{formatPrice(price)}</p>
        ) : (
          // Jika tidak available, tampilkan "Stok Habis" dengan style gray
          <p style={{ color: 'gray' }}>Stok Habis</p>
        )}
      </div>
    </>
  );
};

export default ProductCard;

