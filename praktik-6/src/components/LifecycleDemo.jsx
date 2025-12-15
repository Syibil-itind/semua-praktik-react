import React, { useState, useEffect } from 'react';

const LifecycleDemo = () => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  // 1. Effect tanpa dependencies: Jalan setiap kali render
  useEffect(() => {
    console.log('Effect tanpa dependencies dijalankan setelah setiap render');
  });

  // 2. Effect dengan empty dependencies []: Jalan sekali saat mount
  useEffect(() => {
    console.log('Component mounted effect dengan []');
    
    // Cleanup function: Jalan saat unmount
    return () => {
      console.log('Cleanup dari effect dengan []: component akan unmount');
    };
  }, []);

  // 3. Effect dengan dependency [count]: Jalan saat count berubah
  useEffect(() => {
    console.log('Count berubah:', count);
    document.title = `Count: ${count}`; // Update judul tab browser
    
    return () => {
      console.log('Cleanup sebelum count effect dijalankan lagi');
    };
  }, [count]);

  // 4. Effect dengan dependency [isVisible]
  useEffect(() => {
    console.log('Visibility berubah:', isVisible);
  }, [isVisible]);

  const increment = () => {
    setCount(prev => prev + 1);
  };

  const toggleVisibility = () => {
    setIsVisible(prev => !prev);
  };

  return (
    <div className="lifecycle-demo">
      <h2>Demo Lifecycle dengan useEffect</h2>
      
      <div className="counter-section">
        <h3>Counter: {count}</h3>
        <button onClick={increment} className="btn btn-primary">
          Tambah Count
        </button>
      </div>

      <div className="visibility-section">
        <button onClick={toggleVisibility} className="btn btn-secondary">
          {isVisible ? 'Sembunyikan' : 'Tampilkan'} Pesan
        </button>
        {isVisible && (
          <div className="message-box">
            <p>Pesan ini {isVisible ? 'terlihat' : 'tersembunyi'}</p>
            <p>Count saat ini: {count}</p>
          </div>
        )}
      </div>

      <div className="explanation">
        <h4>Perhatikan Console Browser:</h4>
        <p>Buka Developer Tools (F12) dan lihat console untuk melihat kapan effects dijalankan</p>
      </div>
    </div>
  );
};

export default LifecycleDemo;