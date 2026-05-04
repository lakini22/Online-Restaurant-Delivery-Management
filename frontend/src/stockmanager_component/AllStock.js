import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import "./css/stock.css";
import html2pdf from 'html2pdf.js';
import Header from './Header';

function AllStock() {
  const [stocklist, setStockList] = useState([]);
  const [originalStockList, setOriginalStockList] = useState([]);
  const [searchbtn, setSearchBtn] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedStock, setSelectedStock] = useState(null);
  const [quantity, setQuantity] = useState('');
  const [message, setMessage] = useState('');
  const componentPDF = useRef();

  const getfetchdetails = async () => {
    try {
      const { data } = await axios.get("http://localhost:8020/stock/getstock");
      if (data.success) {
        setStockList(data.data);
        setOriginalStockList(data.data);
      } else {
        alert("Failed to fetch stock details.");
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred while fetching stock details.");
    }
  };

  useEffect(() => {
    getfetchdetails();
  }, []);

  const handleDelete = async (id) => {
    try {
      const { data } = await axios.delete(`http://localhost:8020/stock/deletestock/${id}`);
      if (data.success) {
        getfetchdetails();
        alert("Stock deleted successfully");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const generateSearch = () => {
    if (searchbtn === '') {
      setStockList(originalStockList);
    } else {
      getData(searchbtn);
    }
  };

  const getData = (searchbtn) => {
    const filteredData = originalStockList.filter(stock => 
      stock.name.toLowerCase().includes(searchbtn.toLowerCase())
    );
    setStockList(filteredData);
  };

  const generatePDF = () => {
    const opt = {
      margin: 1,
      filename: 'All_Stocks_Report.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'a2', orientation: 'portrait' }
    };

    document.querySelectorAll('.hide-in-report').forEach(el => el.style.display = 'none');

    html2pdf().from(componentPDF.current).set(opt).save().finally(() => {
      document.querySelectorAll('.hide-in-report').forEach(el => el.style.display = '');
    });
  };

  const handleRequestClick = (stock) => {
    setSelectedStock(stock);
    setShowModal(true);
  };

  const handleModalSubmit = async () => {
  if (quantity && message) {
    console.log("Requested Stock: ", selectedStock.name, quantity, message);
    try {
      const response = await axios.post("http://localhost:8020/stock/requeststock", {
        stockName: selectedStock.name,
        quantity: quantity,
        message: message
      });
      console.log(response.data);
      setSelectedStock("");
      setQuantity("");
      setMessage("");
      alert(`Item ${selectedStock.name} request sent!`);
    } catch (error) {
      console.error("Error adding data:", error);
      alert("An error occurred while adding data");
    }
    setShowModal(false);
  } else {
    alert("Please fill in all fields");
  }
};

  return (
    <div className='top'>
      <div>
        <Header />
      </div>
      
      <div className="stock-search-container">
        <br /><br /><br /><br />
        <div>
          <input
            className="stock-search-input"
            type="search"
            onChange={(e) => setSearchBtn(e.target.value)}
            placeholder="Search"
            aria-label="Search"
          />
          <button onClick={generateSearch} className="stock-search-button" type="button">
            Search
          </button>
        </div>
      </div>

      <div ref={componentPDF} className="stock-table-container">
        <h1 className="stock-table-title">All Stocks</h1>
        <table className="stock-table">
          <thead>
            <tr>
              <th className="name-column">Name</th>
              <th className="quantity-column">Quantity</th>
              <th className="stocktype-column">Stock Type</th>
              <th className="unitPrice-column">Unit Price</th>
              <th className="manufacturedDate-column">Manufactured Date</th>
              <th className="expiryDate-column">Expiry Date</th>
              <th className="action-column hide-in-report">Place Orders</th>
              <th className="action-column hide-in-report">Update</th>
              <th className="action-column hide-in-report">Delete</th>
            </tr>
          </thead>
          <tbody>
            {stocklist.map((stock) => (
              <tr key={stock._id}>
                <td className="name-column">{stock.name}</td>
                <td className="quantity-column">{stock.quantity}</td>
                <td className="stocktype-column">{stock.stocktype}</td>
                <td className="unitPrice-column">{stock.unitPrice}</td>
                <td className="manufacturedDate-column">{stock.manufacturedDate}</td>
                <td className="expiryDate-column">{stock.expiryDate}</td>
                <td className="action-column hide-in-report">
                  <button type="button" onClick={() => handleRequestClick(stock)}>Request</button>
                </td>
                <td className="action-column hide-in-report">
                  <button type="button"><a href={`/updatestock/${stock._id}`}>Update</a></button>
                </td>
                <td className="action-column hide-in-report">
                  <button type="button" onClick={() => handleDelete(stock._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button onClick={generatePDF} className="generate-report-button" type="button">
        Generate Report 
      </button>

      {/* Modal Popup */}
      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h2>Place Order for {selectedStock?.name}</h2>
            <label>Item Name: <strong>{selectedStock?.name}</strong></label><br /> <br />
            <label>Quantity:</label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            /><br />
            <label>Message:</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            /><br />
            <button onClick={handleModalSubmit}>Submit</button>
            <button onClick={() => setShowModal(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AllStock;
