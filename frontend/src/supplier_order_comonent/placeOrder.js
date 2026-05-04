import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import '../css/style.css';

function PlaceOrder() {
    const [orderdata, setorderdata] = useState({
        name: "",
        product: "",
        quantity: "",
        date: "",
    });

    const [supplierData, setsupplierData] = useState({
        name: "",
        product: ""
    });
    
    const [errors, setErrors] = useState({});
    const { id } = useParams();  // Get supplier ID from URL

    // Fetch supplier data when component mounts
    useEffect(() => {
        const fetchSupplierData = async () => {
            try {
                const response = await axios.get(`http://localhost:8020/supplier/user_supplier/${id}`);
                const data = response.data;

                if (data.success) {
                    setsupplierData({
                        name: data.data.name,
                        product: data.data.product
                    });
                    // Pre-fill the orderdata with supplier name and product
                    setorderdata((prev) => ({
                        ...prev,
                        name: data.data.name,
                        product: data.data.product
                    }));
                } else {
                    console.error(data.message);
                }
            } catch (error) {
                console.error('Error fetching supplier data:', error);
            }
        };

        fetchSupplierData();
    }, [id]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setorderdata((prev) => ({
            ...prev,
            [name]: value,
        }));

        const fieldErrors = validateField(name, value);
        setErrors((prev) => ({
            ...prev,
            [name]: fieldErrors[name],
        }));
    };

    const validateField = (fieldName, value) => {
        const fieldErrors = {};

        // Validation rules
        switch (fieldName) {
            case 'product':
                if (!value.trim()) {
                    fieldErrors.product = "Product is required";
                }
                break;
            case 'quantity':
                if (!value.trim()) {
                    fieldErrors.quantity = "Quantity is required";
                } else if (!/^\d+$/.test(value)) {
                    fieldErrors.quantity = "Invalid quantity";
                }
                break;
            case 'date':
                if (!value) {
                    fieldErrors.date = "Date is required";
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
        Object.keys(orderdata).forEach((key) => {
            const fieldErrors = validateField(key, orderdata[key]);
            if (Object.keys(fieldErrors).length > 0) {
                formErrors[key] = fieldErrors[key];
            }
        });
        setErrors(formErrors);

        if (Object.keys(formErrors).length === 0) {
            try {
                // Debugging log to verify data being sent
                console.log(orderdata);
                
                const response = await axios.post("http://localhost:8020/suporder/create_order_supplier", orderdata);
                console.log(response.data);
                alert("Order placed successfully!");
            } catch (error) {
                console.error("Error placing order:", error);
                alert("An error occurred while placing the order");
            }
        }
    };

    return (
        <div className="main">

<div className='upper-btn-bar'>
                <button className="btn1" onClick={() => window.location.href = '/suppliers'}>
                    Suppliers
                </button>
                <button className="btn1" onClick={() => window.location.href = '/addsupplier'}>
                    Add Suppliers
                </button>
                <button className="btn1" onClick={() => window.location.href = '/allorders'}>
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
            <h2>Place New Order</h2>
            </div>
            <form className="form" onSubmit={handleSubmit}>
                
            <div className="main-section">
        <div className="sec-1">
            <div className="feild">
                <label >Supplier / Company Name: </label>
                <input
                    type="text"
                    
                    id="name"
                    name="name"
                    value={orderdata.name} // Auto-fill with fetched supplier name
                    onChange={handleInputChange}
                    readOnly // Prevent editing supplier name
                />                </div>
                <div className="feild">
                <label >Product: </label>
                <select
                    
                    id="product"
                    name="product"
                    value={orderdata.product} // Auto-fill with fetched product category
                    onChange={handleInputChange}
                >
                    <option value="">Select the category</option>
                    <option value="milkProducts">Milk Products</option>
                    <option value="sweets">Sweets</option>
                    <option value="fruits">Fruits</option>
                    <option value="vegetables">Vegetables</option>
                    <option value="spices">Spices</option>
                    <option value="meat">Meat</option>
                    {/* Other options */}
                </select>
                {errors.product && <span className="text-danger">{errors.product}</span>}
              
                </div>
                </div>
<div className="sec-2">
                <div className="feild">
                <label htmlFor="quantity" >Quantity Needed: </label>
                <input
                    type="text"
                    id="quantity"
                    name="quantity"
                    value={orderdata.quantity} // Set value for controlled component
                    placeholder="Enter Quantity Needed"
                    onChange={handleInputChange}
                />
                {errors.quantity && <span className="text-danger">{errors.quantity}</span>}
                </div>
                <div className="feild">
                <label htmlFor="date" >Date: </label>
                <input
                    type="date"
                    id="date"
                    name="date"
                    value={orderdata.date} // Set value for controlled component
                    onChange={handleInputChange}
                />
                {errors.date && <span className="text-danger">{errors.date}</span>}
                </div>
                </div>
                </div>
                <div className="form-btn">
                <button className='btn1'>Send Order</button>
                </div>
            </form>
        </div>
    );
}

export default PlaceOrder;
