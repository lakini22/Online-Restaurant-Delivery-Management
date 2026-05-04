import React, { useState } from "react";
import axios from "axios";
import '../css/style.css';

function AddSupplier() {
  const [formdata, setformdata] = useState({
    name: "",
    phone: "",
    email: "",
    product: "",
    type: "",
    unitPrice: "",
    contractStart: "",
    contractEnd: "",
  });
  const [errors, setErrors] = useState({});

  const handleOnChange = (e) => {
    const { value, name } = e.target;
    setformdata((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Validate the field being edited
    const fieldErrors = validateField(name, value);
    setErrors((prev) => ({
      ...prev,
      [name]: fieldErrors[name],
    }));
  };

  const validateField = (fieldName, value) => {
    const fieldErrors = {};

    // Validation rules for the specific field
    switch (fieldName) {
      case "name":
        // Validation rules for the name field
        if (!value.trim()) {
          fieldErrors.name = "Supplier name is required";
        } else if (!/^[a-zA-Z\s]+$/.test(value)) {
          fieldErrors.name = "Invalid format";
        }
        break;
      case "phone":
        // Validation rules for the phone field
        if (!value.trim()) {
          fieldErrors.phone = "Supplier contact number is required";
        } else if (!/^\d{3}\d{7}$/.test(value)) {
          fieldErrors.phone = "Invalid phone number format";
        }
        break;
      case "email":
        // Validation rules for the email field
        if (!value.trim()) {
          fieldErrors.email = "Supplier email address is required";
        } else if (!/\S+@\S+\.\S+/.test(value)) {
          fieldErrors.email = "Invalid email address format";
        }
        break;
      case "product":
        // Validation rules for the product field
        if (!value.trim()) {
          fieldErrors.product = "Product category is required";
        }
        break;
      case "type":
        // Validation rules for the type field
        if (!value.trim()) {
          fieldErrors.type = "Type of product supplied is required";
        }
        break;
      case "unitPrice":
        // Validation rules for the unitPrice field
        if (!value.trim()) {
          fieldErrors.unitPrice = "Price per unit is required";
        } else if (!/^\d+(\.\d{1,2})?$/.test(value)) {
          fieldErrors.unitPrice = "Invalid price format";
        }
        break;
      case "contractStart":
        // Validation rules for the contractStart field
        if (!value) {
          fieldErrors.contractStart = "Contract start date is required";
        }
        break;
      case "contractEnd":
        // Validation rules for the contractEnd field
        if (!value) {
          fieldErrors.contractEnd = "Contract end date is required";
        } else if (value <= formdata.contractStart) {
          fieldErrors.contractEnd =
            "Contract end date must be after the contract start date";
        }
        break;
      default:
        break;
    }

    return fieldErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formErrors = {};

    // Validate all fields before submitting the form
    Object.keys(formdata).forEach((key) => {
      const fieldErrors = validateField(key, formdata[key]);
      if (Object.keys(fieldErrors).length > 0) {
        formErrors[key] = fieldErrors[key];
      }
    });
    setErrors(formErrors);

    if (Object.keys(formErrors).length === 0) {
      try {
        const response = await axios.post(
          "http://localhost:8020/supplier/create_supplier",
          formdata
        );
        console.log(response.data);
        alert("Data added successfully!");
      } catch (error) {
        console.error("Error adding data:", error);
        alert("An error occurred while adding data");
      }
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
        <h2>Add NEW SUPPLIER</h2>
      </div>
      <form className="form" onSubmit={handleSubmit}>
        <div className="main-section">
          <div className="sec-1">
            <div className="feild">
              <label htmlFor="name" >
                Supplier Name / Company Name
              </label>
              <input
                type="text"
                
                id="name"
                name="name"
                placeholder="Enter Supplier Name"
                onChange={handleOnChange}
              />
              {errors.name && (
                <span className="text-danger">{errors.name}</span>
              )}
            </div>

            <div className="feild">
              <label htmlFor="phone" >
                Supplier contact number
              </label>
              <input
                type="text"
                
                id="phone"
                name="phone"
                placeholder="XXX-XXXXXXX"
                onChange={handleOnChange}
              />
              {errors.phone && (
                <span className="text-danger">{errors.phone}</span>
              )}
            </div>

            <div className="feild">
              <label htmlFor="email" >
                Supplier E-mail Address :
              </label>
              <input
                type="text"
                
                id="email"
                name="email"
                placeholder="someone@abc.com"
                onChange={handleOnChange}
              />
              {errors.email && (
                <span className="text-danger">{errors.email}</span>
              )}
            </div>

            <div className="feild">
              <label htmlFor="product" >
                Product category
              </label>
              <select
                id="product"
                name="product"
                onChange={handleOnChange}
              >
                <option value="">Select the category</option>
               
                <option value="milkProducts">Milk Products</option>
                <option value="spices">Spices</option>
                <option value="vegetables">Vegetables</option>
                <option value="fruits">Fruits</option>
                <option value="sweets">Sweets</option>
                <option value="meat">Meat</option>
                
              </select>
              {errors.product && (
                <span className="text-danger">{errors.product}</span>
              )}
            </div>
          </div>
          <div className="sec-2">
            <div className="feild">
              <label htmlFor="type" >
                Type of the product that is supplied
              </label>
              <select
                className="form-select"
                id="type"
                name="type"
                onChange={handleOnChange}
              >
                <option value="">Select the category</option>
                <option value="local">Local</option>
                <option value="imported">Imported</option>
              </select>
              {errors.type && (
                <span className="text-danger">{errors.type}</span>
              )}
            </div>

            <div className="feild">
              <label htmlFor="unitPrice" >
                Price per unit (Rs.)
              </label>
              <input
                type="text"
                
                id="unitPrice"
                name="unitPrice"
                placeholder="Enter the price per unit in Rupees"
                onChange={handleOnChange}
              />
              {errors.unitPrice && (
                <span className="text-danger">{errors.unitPrice}</span>
              )}
            </div>

            <div className="feild">
              <label htmlFor="contractStart" >
                Start date of the contract
              </label>
              <input
                type="date"
                
                id="contractStart"
                name="contractStart"
                placeholder="dd/mm/yyyy"
                onChange={handleOnChange}
              />
              {errors.contractStart && (
                <span className="text-danger">{errors.contractStart}</span>
              )}
            </div>

            <div className="feild">
              <label htmlFor="contractEnd" >
                End date of the contract
              </label>
              <input
                type="date"
                
                id="contractEnd"
                name="contractEnd"
                placeholder="dd/mm/yyyy"
                onChange={handleOnChange}
              />
              {errors.contractEnd && (
                <span className="text-danger">{errors.contractEnd}</span>
              )}
            </div>
          </div>
        </div>
        <div className="form-btn">
          <button type="submit" className="btn1">
            Add Supplier
          </button>
          </div>
      </form>
    </div>
  );
}

export default AddSupplier;
