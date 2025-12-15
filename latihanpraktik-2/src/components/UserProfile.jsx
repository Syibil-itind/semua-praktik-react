// File: src/components/UserProfile.jsx
import React from 'react'; // [cite: 58]

const UserProfile = ({ user, isLoggedIn }) => { // [cite: 59]
  // Jika tidak Login, tampilkan pesan [cite: 60]
  if (!isLoggedIn) { // [cite: 61]
    return ( // [cite: 62]
      <div className="alert"> {/* [cite: 64] */}
        <p>Silakan login terlebih dahulu</p> {/* [cite: 65] */}
      </div> // [cite: 66]
    );
  }

  // Jika login, tampilkan profile menggunakan Fragment [cite: 68]
  return (
    <> {/* [cite: 70] */}
      <div className="profile-header"> {/* [cite: 71] */}
        <h2>Profile Pengguna</h2> {/* [cite: 72] */}
        <img
          src={user.avatar || "/default-avatar.png"} // [cite: 74]
          alt="Avatar" // [cite: 75]
          className="avatar" // [cite: 77]
        /> {/* [cite: 76] */}
      </div>
      <div className="profile-details"> {/* [cite: 79] */}
        <p><strong>Nama:</strong> {user.name}</p> {/* [cite: 80] */}
        <p><strong>Email:</strong> {user.email}</p> {/* [cite: 81] */}
        <p><strong>Bergabung sejak:</strong> {new Date(user.joinDate).toLocaleDateString()}</p> {/* [cite: 82, 83] */}
      </div>
    </> // [cite: 86]
  );
};

export default UserProfile; // [cite: 87]