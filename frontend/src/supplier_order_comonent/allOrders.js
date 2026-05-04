import { useState, useEffect } from "react";
import axios from "axios";
import '../css/style.css';

function AllOrders() {
  const [orderlist, setorderlist] = useState([]);

  const [searchbtn, setSearchBtn] = useState("");

  //read
  const getfetchdetails = async () => {
    try {
      const data = await axios.get(
        "http://localhost:8020/suporder/order_supplier"
      );
      console.log(data.data.success);
      if (data.data.success) {
        setorderlist(data.data.data);
      }
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    getfetchdetails();
  }, []);

 // Delete order
const handledelete = async (id) => {
  const isConfirmed = window.confirm('Are you sure you want to delete this order?');

  if (isConfirmed) { // Only proceed if the user confirms
    try {
      const { data } = await axios.delete(
        "http://localhost:8020/suporder/delete_order_supplier/" + id
      );
      if (data.success) {
        getfetchdetails(); // Refresh the list after deletion
        console.log(data.message);
        alert("Order deleted successfully!");
      }
    } catch (err) {
      console.error("Failed to delete order", err);
      alert("Failed to delete order");
    }
  }
};


  //Search Button
  const generateSearch = (e) => {
    getData(searchbtn);
  };

  const getData = (searchbtn) => {
    const getdata = orderlist.filter((order) =>
      order.product.toLowerCase().includes(searchbtn.toLowerCase())
    );
    setorderlist(getdata);
  };

  return (
    <div className="main">
      <div className="upper-btn-bar">
        <button
          className="btn1"
          onClick={() => (window.location.href = "/suppliers")}
        >
          Suppliers
        </button>
        <button
          className="btn1"
          onClick={() => (window.location.href = "/addsupplier")}
        >
          Add Suppliers
        </button>
        <button
          className="btn1"
          onClick={() => (window.location.href = "/allorders")}
        >
          All Orders
        </button>
        <button
          className="btn1"
          onClick={() => (window.location.href = "/requestStock")}
        >
          Request Stock
        </button>
      </div>
      <div className="headdingbar">
        <h2>All Suppliers</h2>
        <div className="searchbtn">
          <input
            className="in"
            type="search"
            onChange={(e) => setSearchBtn(e.target.value)}
            placeholder="Search"
            aria-label="Search"
          />

          <button
            onClick={(e) => generateSearch(e)}
            className="btn1"
            type="submit"
          >
            Search
          </button>
        </div>
      </div>

      <table>
        <tr>
          <th>Supplier Name</th>
          <th>Product</th>
          <th>Quantity</th>
          <th>Date</th>
          <th>Edit Order</th>
          <th>Delete</th>
        </tr>

        <tbody>
          {orderlist.map((e1) => {
            return (
              <tr>
                <td> {e1.name}</td>
                <td> {e1.product}</td>
                <td> {e1.quantity}</td>
                <td> {e1.date}</td>
                <td>
                  <a href={`/updateorder/${e1._id}`} className="btn2">
                    Edit Order
                  </a>
                </td>
                <td>
                  <button className="btn3" onClick={() => handledelete(e1._id)}>Delete</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
export default AllOrders;
