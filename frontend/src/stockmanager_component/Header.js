import React from 'react';
import './css/stock.css';

function Header() {
  return (
    <div className='nav'>
      <div className="navbar1">
        <a href="/stockdashboard"><button className='header-btn'>Dash Board</button></a>
        <a href="/allstocks"><button className='header-btn'>All Stocks</button></a>
        <a href="/addstock"><button className='header-btn'>Add New Stock</button></a>
      </div>
    </div>
  );
}

export default Header;
