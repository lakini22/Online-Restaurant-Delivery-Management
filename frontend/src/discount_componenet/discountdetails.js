import { useEffect, useState, useRef } from "react";
import axios from "axios";
import "../css/style.css";
import { useReactToPrint } from "react-to-print";

function DiscountDetails() {
  const componentPDF = useRef();
  const [showdiscounts, setShowDiscounts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState("");
  const [selectedDiscount, setSelectedDiscount] = useState(null);
  const [selectedDiscountPercentage, setSelectedDiscountPercentage] = useState(null);

  const fetchDiscountData = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8020/discounts/discount_read"
      );
      if (response.data.success) {
        setShowDiscounts(response.data.data);
      }
    } catch (error) {
      alert(error);
    }
  };

  const fetchItems = async () => {
    try {
      const response = await axios.get("http://localhost:8020/items/item");
      if (response.data.success) {
        setItems(response.data.data);
      }
    } catch (error) {
      alert(error);
    }
  };

  useEffect(() => {
    fetchDiscountData();
    fetchItems();
  }, []);

  const handleDelete = async (id) => {
    const isConfirmed = window.confirm("Are you sure you want to delete this discount item?");
    if (isConfirmed) {
      try {
        const response = await axios.delete(`http://localhost:8020/discounts/delete_discount/${id}`);
        if (response.data.success) {
          fetchDiscountData();
          alert("Discount item deleted successfully!");
        }
      } catch (error) {
        alert(error);
      }
    }
  };

  const generatePDF = useReactToPrint({
    content: () => componentPDF.current,
    documentTitle: "Discounts Report",
    onBeforeGetContent: () => {
      const dateElement = document.createElement("h6");
      dateElement.textContent = `Date: ${new Date().toLocaleDateString()}`;
      dateElement.id = "pdfDate";
      componentPDF.current.appendChild(dateElement);
    },
    onAfterPrint: () => {
      const dateElement = document.getElementById("pdfDate");
      if (dateElement) {
        componentPDF.current.removeChild(dateElement);
      }
      alert("Data saved in PDF");
    },
  });

  // Handle discount assignment to the item
  const handleAddItem = async () => {
    if (selectedItem && selectedDiscount && selectedDiscountPercentage !== null) {
      try {
        const response = await axios.put(
          `http://localhost:8020/items/item_update_discount/${selectedItem}`,
          { discount_Name: selectedDiscount, discount_percentage: selectedDiscountPercentage }
        );
        if (response.data.success) {
          alert("Discount added to item successfully!");
          setShowModal(false);
        } else {
          alert("Failed to add discount to item");
        }
      } catch (error) {
        alert(error);
      }
    } else {
      alert("Please select an item and a discount");
    }
  };

  return (
    <div className="main">
      <div className="upper-btn-bar">
        <button className="btn1" onClick={() => (window.location.href = "/discountdetails")}>
          Offers
        </button>
        <button className="btn1" onClick={() => (window.location.href = "/adddiscount")}>
          Add Offer
        </button>
        <button className="btn1" onClick={() => setShowModal(true)}>
          Add Item
        </button>
      </div>
      <div className="headdingbar">
        <h2>Total Items</h2>
      </div>
      <div ref={componentPDF} style={{ width: "100%" }}>
        <table>
          <thead>
            <tr>
              <th>Offer Name</th>
              <th>Discounted Percentage</th>
              <th>Category</th>
              <th>Choose Option</th>
            </tr>
          </thead>
          <tbody>
            {showdiscounts.map((discount) => (
              <tr key={discount._id}>
                <td>{discount.item}</td>
                <td>{discount.dis}</td>
                <td>{discount.category}</td>
                <td>
                  <button className="btn2" onClick={() => (window.location.href = `/update_discount/${discount._id}`)}>
                    Edit Discount
                  </button>
                  <button className="btn3" onClick={() => handleDelete(discount._id)}>
                    Delete Item
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="report">
        <button className="btn2" onClick={generatePDF}>
          Download Report
        </button>
      </div>

      {/* Modal for Adding Item */}
      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h3>Select Item to Add Discount</h3>
            <select onChange={(e) => setSelectedItem(e.target.value)} value={selectedItem}>
              <option value="">Select Item</option>
              {items.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.item_name} - {item.item_type}
                </option>
              ))}
            </select>
            <br />
            <h3>Select Discount</h3>
            <select
              onChange={(e) => {
                const selectedDiscountData = showdiscounts.find(discount => discount._id === e.target.value);
                setSelectedDiscount(selectedDiscountData.category);
                setSelectedDiscountPercentage(selectedDiscountData.dis); // Assuming `dis` is the percentage
              }}
              value={selectedDiscount}
            >
              <option value="">Select Discount</option>
              {showdiscounts.map((discount) => (
                <option key={discount._id} value={discount._id}>
                  {discount.item} - {discount.dis}%
                </option>
              ))}
            </select>
            <br />
            <button onClick={handleAddItem}>Add Discount to Item</button>
            <button onClick={() => setShowModal(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default DiscountDetails;
