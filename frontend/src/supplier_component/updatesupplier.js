import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import '../css/style.css';

function UpdateSupplier() {
  const { id } = useParams();

  const [supplierData, setsupplierData] = useState({
    name: "",
    phone: "",
    product: "",
    type: "",
    unitPrice: "",
    contractStart: "",
    contractEnd: "",
  });

  useEffect(() => {
    const fetchSupplierData = async () => {
      try {
        const response = await fetch(
          `http://localhost:8020/supplier/user_supplier/${id}`
        );
        const data = await response.json();
        console.log(data);

        if (data.success) {
          setsupplierData(data.data);
        } else {
          console.error(data.message);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchSupplierData();
  }, []);

  const handleInputChange = (e) => {
    setsupplierData({
      ...supplierData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async () => {
    try {
      const response = await fetch(
        `http://localhost:8020/supplier/update_supplier/`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: supplierData._id,
            ...supplierData,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        console.log("User updated successfully");
        alert("Data updated successfully!");
      } else {
        console.error(data.message);
      }
    } catch (error) {
      console.error("Error updating user:", error);
      alert("Error updating successfully!");
    }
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
      <div className="heading-bar">
        <h2>Update Supplier</h2>
      </div>
      <form className="form">
        <div className="main-section">
          <div className="sec-1">
            <div className="feild">
              <label htmlFor="name">Supplier Name / Company Name</label>

              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter Supplier Name"
                onChange={handleInputChange}
                value={supplierData?.name}
              />
            </div>

            <div className="feild">
              <label htmlFor="phone">Supplier contact number</label>

              <input
                type="text"
                id="phone"
                name="phone"
                placeholder="XXX-XXXXXXX"
                onChange={handleInputChange}
                value={supplierData?.phone}
              />
            </div>

            <div className="feild">
              <label htmlFor="product">Product category</label>

              <select
                id="product"
                name="product"
                onChange={handleInputChange}
                value={supplierData?.product}
              >
                <option value="">Select the category</option>
                <option value="cotton">Cotton</option>
                <option value="nylon">Nylon</option>
                <option value="polyester">Polyester</option>
                <option value="linen">Linen</option>
                <option value="silk">Silk</option>
                <option value="beads">Beads</option>
                <option value="zipper">Zippers</option>
                <option value="ribbon">Ribbons</option>
                <option value="dye">Fabric dyes</option>
                <option value="box">Shipping Boxes</option>
                <option value="sewingThread">Sewing Threads</option>
                <option value="elastic">Elastics</option>
                <option value="glue">Glues</option>
                <option value="lableTag">Labels and Tags</option>
              </select>
            </div>

            <div className="feild">
              <label htmlFor="type">Type of the product that is supplied</label>

              <select
                id="type"
                name="type"
                onChange={handleInputChange}
                value={supplierData?.type}
              >
                <option value="">Select the category</option>
                <option value="local">Local</option>
                <option value="imported">Imported</option>
              </select>
            </div>
          </div>
          <div className="sec-2">
            <div className="feild">
              <label htmlFor="unitPrice">Price per unit (Rs.)</label>

              <input
                type="text"
                id="unitPrice"
                name="unitPrice"
                placeholder="Enter the price per unit in Rupees"
                onChange={handleInputChange}
                value={supplierData?.unitPrice}
              />
            </div>

            <div className="feild">
              <label htmlFor="contractStart">Start date of the contract</label>

              <input
                type="text"
                id="contractStart"
                name="contractStart"
                placeholder="dd/mm/yyyy"
                onChange={handleInputChange}
                value={supplierData?.contractStart}
              />
            </div>

            <div className="feild">
              <label htmlFor="contractEnd">End date of the contract</label>

              <input
                type="text"
                id="contractEnd"
                name="contractEnd"
                placeholder="dd/mm/yyyy"
                onChange={handleInputChange}
                value={supplierData?.contractEnd}
              />
            </div>
          </div>
        </div>

        <div className="form-btn">
          <button onClick={handleUpdate} className="btn1">
            Update
          </button>
        </div>
      </form>
    </div>
  );
}

export default UpdateSupplier;
