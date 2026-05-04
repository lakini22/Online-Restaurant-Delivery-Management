import React, { useState } from 'react';
import axios from 'axios';
import './css/stock.css';
import { useNavigate } from 'react-router-dom'
import Header from './Header';

function AddStock() {
    const [formdata, setformdata] = useState({
        name: "",
        quantity: "",
        stocktype: "",
        unitPrice: "",
        manufacturedDate: "",
        expiryDate: "",
    });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const handleOnChange = (e) => {
        const { value, name } = e.target;
        setformdata((prev) => ({
            ...prev,
            [name]: value
        }));

        // Validate the field being edited
        const fieldErrors = validateField(name, value);
        setErrors((prev) => ({
            ...prev,
            [name]: fieldErrors[name]
        }));
    };

    const validateField = (fieldName, value) => {
        const fieldErrors = {};
    
        // Validation rules for the specific field
        switch (fieldName) {
            case 'name':
                if (!value.trim()) {
                    fieldErrors.name = "Stock name is required";
                } else if (!/^[a-zA-Z\s]+$/.test(value)) {
                    fieldErrors.name = "Invalid format";
                }
                break;
            case 'quantity':
                if (!value.trim()) {
                    fieldErrors.quantity = "Quantity is required";
                } else if (!/^\d+$/.test(value)) {
                    fieldErrors.quantity = "Invalid format, must be a number";
                }
                break;
            case 'stocktype':
                if (!value.trim()) {
                    fieldErrors.stocktype = "Stock category is required";
                }
                break;
            case 'unitPrice':
                if (!value.trim()) {
                    fieldErrors.unitPrice = "Price per unit is required";
                } else if (!/^\d+(\.\d{1,2})?$/.test(value)) {
                    fieldErrors.unitPrice = "Invalid price format";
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
                const response = await axios.post("http://localhost:8020/stock/createstock", formdata);
                console.log(response.data);
                alert("Data added successfully!");
                // Reset form data after successful submission
                setformdata({
                    name: "",
                    quantity: "",
                    stocktype: "",
                    unitPrice: "",
                    manufacturedDate: "",
                    expiryDate: ""
                });
                setErrors({}); // Clear errors
                navigate('/allstocks');
            } catch (error) {
                console.error("Error adding data:", error);
                alert("An error occurred while adding data");
            }
        }
    };

    return (
        <div>
            <div>
                <Header />
            </div>
            <div className="container-form">
    <form onSubmit={handleSubmit}>
        <div>
            <h2>ADD NEW STOCK</h2>
        </div>
        <br />
        <div className="form-row">
            <div className="form-col">
                <div className="mb-3">
                    <label htmlFor="name" className="form-label">
                        Stock Name
                    </label>
                    <input
                        type="text"
                        className="form-control"
                        id="name"
                        name="name"
                        placeholder="Enter Stock Name"
                        onChange={handleOnChange}
                    />
                    {errors.name && <span className="text-danger">{errors.name}</span>}
                </div>

                <div className="mb-3">
                    <label htmlFor="quantity" className="form-label">
                        Quantity
                    </label>
                    <input
                        type="number"
                        className="form-control"
                        id="quantity"
                        name="quantity"
                        placeholder="Number of stock"
                        onChange={handleOnChange}
                    />
                    {errors.quantity && <span className="text-danger">{errors.quantity}</span>}
                </div>

                <div className="mb-3">
                    <label htmlFor="stocktype" className="form-label">
                        Stock Type
                    </label>
                    <select
                        className="form-select"
                        id="stocktype"
                        name="stocktype"
                        onChange={handleOnChange}
                    >
                        <option value="">Select the category</option>
                        <option value="dishes">Dishes</option>
                        <option value="ingredients">Ingredients</option>
                        <option value="cutleries">Cutleries</option>
                        <option value="spice">Spice</option>
                        <option value="containers">Containers</option>
                    </select>
                    {errors.stocktype && <span className="text-danger">{errors.stocktype}</span>}
                </div>

                <div className="mb-3">
                    <label htmlFor="unitPrice" className="form-label">
                        Unit Price (Rs.)
                    </label>
                    <input
                        type="number"
                        className="form-control"
                        id="unitPrice"
                        name="unitPrice"
                        placeholder="Enter the price per unit in Rupees"
                        onChange={handleOnChange}
                    />
                    {errors.unitPrice && <span className="text-danger">{errors.unitPrice}</span>}
                </div>
            </div>

            <div className="form-col">
                <div className="mb-3">
                    <label htmlFor="contractStart" className="form-label">
                        Manufactured Date
                    </label>
                    <input
                        type="date"
                        className="form-control"
                        id="manufacturedDate"
                        name="manufacturedDate"
                        placeholder="dd/mm/yyyy"
                        onChange={handleOnChange}
                    />
                    {errors.contractStart && <span className="text-danger">{errors.contractStart}</span>}
                </div>

                <div className="mb-3">
                    <label htmlFor="contractEnd" className="form-label">
                        Expiry Date
                    </label>
                    <input
                        type="date"
                        className="form-control"
                        id="expiryDate"
                        name="expiryDate"
                        placeholder="dd/mm/yyyy"
                        onChange={handleOnChange}
                    />
                    {errors.contractEnd && <span className="text-danger">{errors.contractEnd}</span>}
                </div>
            </div>
        </div>
        <br />
        <center>
            <button type="submit" className="btn"> 
                Add Stock
            </button>
        </center>
    </form>
</div>

        </div>
    );
}

export default AddStock; 
