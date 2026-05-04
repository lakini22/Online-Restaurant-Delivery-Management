import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./itemstyle.css";
import { FaSearch } from "react-icons/fa"; // Import Font Awesome Search icon
import img from '../images/logo.png';
import bag from '../images/bag.svg';

const OffersShow = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState(""); // State to store the search term
  const [filteredItems, setFilteredItems] = useState([]); // State to store filtered items

  const categories = ["seasonal offers", "standard offers"]; // Updated categories

  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true);
        const response = await axios.get("http://localhost:8020/items/item");
        setItems(response.data.data);
        setFilteredItems(response.data.data); // Initialize filteredItems with all items
        setLoading(false);
      } catch (err) {
        setError("Error fetching items");
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  // Filter items based on the search term
  useEffect(() => {
    const filtered = items.filter((item) =>
      item.item_name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredItems(filtered); // Update the filteredItems state
  }, [searchTerm, items]); // Runs every time the searchTerm or items change

  if (loading) {
    return <div className="loading-container">Loading items...</div>;
  }

  if (error) {
    return <div className="error-container">{error}</div>;
  }

  return (
    <div className="main-container">
      <header className="header">
        <img src={img} alt="Logo" className="sidebar-logo" />
        <div className="search-container">
          <div className="search-input-wrapper">
            <input
              type="text"
              placeholder="Search Menu"
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)} // Update searchTerm as the user types
            />
            <FaSearch className="search-icon" /> {/* Search icon */}
          </div>
          <img src={bag} alt="bag" className="bagIco" />
          <button className="sign-in-btn">Sign up</button>
        </div>
      </header>

      <div className="menu-header">
        <h1 className="menu-title">Our Offers</h1>
      </div>

      <div className="items-section">
        {categories.map((category) => (
          <div key={category} className="category-section">
            <h2>{category}</h2>
            <div className="item-list">
              {filteredItems
                .filter((item) => item.discount_Name === category) // Filter items by discount_Name
                .map((item) => {
                  // Calculate the discounted price
                  const originalPrice = parseFloat(item.price); // Ensure price is a number
                  const discountAmount = (item.discount_percentage / 100) * originalPrice;
                  const discountedPrice = originalPrice - discountAmount;

                  return (
                    <div key={item._id} className="item-card" style={{  height: '470px' }}>
                      <img
                        src={item.imageUrl ? item.imageUrl : "/default-image.png"}
                        alt={item.item_name}
                        className="item-image"
                      />
                      <div className="item-info">
                        <h3 className="item-name">{item.item_name}</h3>
                        <p className="item-price">
                          <span className="original-price" style={{textDecoration:'line-through'}}>Rs.{originalPrice.toFixed(2)}</span>
                        </p>
                        <p className="item-price">
                          <span className="discounted-price" style={{color:'red'}}>Rs.{discountedPrice.toFixed(2)}</span>
                        </p>
                        <div className="item-buttons">

                          <Link
                            to={`/itemdetailshow/${item._id}`}
                            className="addtocart-button"
                            >
                            Add to Cart
                          </Link>
                          <button className="details-button">Details</button>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        ))}
      </div>

      <footer className="footer">
        <img src={img} alt="Logo" className="sidebar-logo" />
        <nav>
          <a href="/about">About Us</a>
          <a href="/delivery">Delivery</a>
          <a href="/faq">FAQs</a>
          <a href="/contact">Contact</a>
        </nav>
        <p>© 2024 Your Company. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default OffersShow;
