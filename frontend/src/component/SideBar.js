// Sidebar.js
import React from 'react';
import './SideBar.css'; // Create this CSS file for styling
import img from '../images/logo.png'
const Sidebar = () => {
  return (
    <div className="sidebar">
        <img src={img} alt="Logo" className="sidebar-logo"/>
      <ul>
        <li><a href="/itemDashboard">Items</a></li>
        <li><a href="/paymentdetails">Payments</a></li>
        <li><a href="/orderrepoart">Orders</a></li>
        <li><a href="/discountDashboard">Offers</a></li>
        <li><a href="/count">Suppliers</a></li>
        <li><a href="/driverrepoart">Drivers</a></li>
        <li><a href="/stockdashboard">Stocks</a></li>
      </ul>
    </div>
  );
}

export default Sidebar;
