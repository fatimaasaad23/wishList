import React, { useState } from "react";
import "./App.css";

function App() {

  const [wishlist, setWishlist] = useState([
    { id: 1, name: "BlackView Tablet" },
    { id: 2, name: "Infinix hot 60 pro" },
    { id: 3, name: "AirPods" },
  ]);

  // حالة للتحكم بالـ Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newItem, setNewItem] = useState("");

  // حالة للتحكم بالـ Dark Mode
  const [darkMode, setDarkMode] = useState(false);

  // حذف عنصر
  const removeItem = (id) => {
    setWishlist(wishlist.filter((item) => item.id !== id));
  };

  // حذف الكل
  const clearAll = () => {
    setWishlist([]);
  };

  // إضافة عنصر جديد
  const addItem = () => {
    if (newItem.trim() === "") return;
    const newProduct = {
      id: Date.now(),
      name: newItem,
    };
    setWishlist([...wishlist, newProduct]);
    setNewItem("");
    setIsModalOpen(false);
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="header">
        <h1>My Wishlist</h1>
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>

      <ul className="wishlist">
        {wishlist.length === 0 ? (
          <p className="empty">Your wishlist is empty 😢</p>
        ) : (
          wishlist.map((item) => (
            <li key={item.id} className="wishlist-item">
              <span>{item.name}</span>
              <button onClick={() => removeItem(item.id)}>❌</button>
            </li>
          ))
        )}
      </ul>

      <div className="actions">
        <button onClick={() => setIsModalOpen(true)}>➕ Add Item</button>
        {wishlist.length > 0 && (
          <button onClick={clearAll} className="clear">
            🗑️ Clear All
          </button>
        )}
      </div>

      {/* Modal لإضافة عنصر */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Add New Item</h2>
            <input
              type="text"
              value={newItem}
              onChange={(e) => setNewItem(e.target.value)}
              placeholder="Enter product name"
            />
            <div className="modal-actions">
              <button onClick={addItem}>Add</button>
              <button onClick={() => setIsModalOpen(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
