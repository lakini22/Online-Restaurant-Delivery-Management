import { useState, useEffect, useRef } from "react";
import axios from "axios";
import "../css/style.css";
import html2pdf from "html2pdf.js";

function AllSupplier() {
  const [supplierlist, setSupplierList] = useState([]);
  const [searchbtn, setSearchBtn] = useState("");
  const componentPDF = useRef();

  // Fetch supplier details
  const getfetchdetails = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:8020/supplier/supplier"
      );
      if (data.success) {
        setSupplierList(data.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    getfetchdetails();
  }, []);

// Delete supplier
const handleDelete = async (id) => {
  const isConfirmed = window.confirm('Are you sure you want to delete this supplier?');
  
  if (isConfirmed) { // Only delete if the user confirms
    try {
      const { data } = await axios.delete(
        `http://localhost:8020/supplier/delete_supplier/${id}`
      );
      if (data.success) {
        getfetchdetails(); // Refresh the list after deletion
        alert("Deleted supplier successfully!");
      }
    } catch (err) {
      console.error("Failed to delete supplier", err);
    }
  }
};


  // Search button
  const generateSearch = () => {
    getData(searchbtn);
  };

  const getData = (searchbtn) => {
    const filteredData = supplierlist.filter((supplier) =>
      supplier.product.toLowerCase().includes(searchbtn.toLowerCase())
    );
    setSupplierList(filteredData);
  };

  // Generate PDF report
  const generatePDF = () => {
    const opt = {
      margin: 1,
      filename: "All_Suppliers_Report.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "a2", orientation: "portrait" },
    };

    // Hide the action columns
    document
      .querySelectorAll(".hide-in-report")
      .forEach((el) => (el.style.display = "none"));

    // Generate the PDF
    html2pdf()
      .from(componentPDF.current)
      .set(opt)
      .save()
      .finally(() => {
        // Show the action columns again
        document
          .querySelectorAll(".hide-in-report")
          .forEach((el) => (el.style.display = ""));
      });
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
          <button onClick={generateSearch} className="btn1" type="submit">
            Search
          </button>
        </div>
      </div>

      <div ref={componentPDF}>
        <table className="supplier-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone Number</th>
              <th>Product</th>
              <th>Type</th>
              <th>Unit Price</th>
              <th>Contract Start</th>
              <th>Contract End</th>
              <th className="hide-in-report">Place Orders</th>
              <th className="hide-in-report">Update</th>
              <th className="hide-in-report">Delete</th>
            </tr>
          </thead>
          <tbody>
            {supplierlist.map((supplier) => (
              <tr key={supplier._id}>
                <td>{supplier.name}</td>
                <td>{supplier.phone}</td>
                <td>{supplier.product}</td>
                <td>{supplier.type}</td>
                <td>{supplier.unitPrice}</td>
                <td>{supplier.contractStart}</td>
                <td>{supplier.contractEnd}</td>
                <td className="hide-in-report">
                  <a href={`/order/${supplier._id}`} className="btn1">
                    Order
                  </a>
                </td>
                <td className="hide-in-report">
                  <a href={`/update/${supplier._id}`} className="btn2">
                    Update
                  </a>
                </td>
                <td className="hide-in-report">
                  <button
                    onClick={() => handleDelete(supplier._id)}
                    className="btn3"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="report">
        <button onClick={generatePDF} className="btn2" type="submit">
          Generate Report
        </button>
      </div>
    </div>
  );
}

export default AllSupplier;
