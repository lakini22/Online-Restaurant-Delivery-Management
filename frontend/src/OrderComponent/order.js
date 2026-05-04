import { useState } from "react";
import axios from "axios";
import '../css/style.css'

function Order(){
    const [order, setOrder] = useState({
        order_id: "",
        address: "",
        total: "",
        contact_no: "",
        date: "",
    });

    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState(false);  // To track success

    const validateForm = () => {
        const newErrors = {};

        if (!order.order_id.trim()) {
            newErrors.order_id = "Order ID is required.";
        }
        if (!order.address.trim()) {
            newErrors.address = "Address is required.";
        } else if (order.address.length < 12) {
            newErrors.address = "Address must be at least 12 characters long.";
        }
        if (!order.total) {
            newErrors.total = "Total amount is required.";
        } else if (isNaN(order.total) || order.total <= 0) {
            newErrors.total = "Total must be a positive number.";
        }
        if (!order.contact_no) {
            newErrors.contact_no = "Contact number is required.";
        } else if (!/^\d{10}$/.test(order.contact_no)) {
            newErrors.contact_no = "Contact number must be 10 digits.";
        }
        if (!order.date) {
            newErrors.date = "Date is required.";
        }

        return newErrors;
    };

    const handleOnChange = (e) => {
        const { name, value } = e.target;
        setOrder((prevOrder) => ({
            ...prevOrder,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validateForm();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            setSuccess(false);  // Reset success state
        } else {
            setErrors({});  // Clear errors if validation passes
            const validOrderData = {
                order_id: order.order_id,
                address: order.address,
                total: parseFloat(order.total),  // Convert total to a number
                contact_no: order.contact_no,
                date: order.date
            };

            try {
                const response = await axios.post("http://localhost:8020/order/order_create", validOrderData);
                console.log(response.data);
                setSuccess(true);  // Set success if the order is added
                alert("Order Successfully Added!");
            } catch (error) {
                console.error("Error adding order:", error);
                alert("Failed to add order. Please try again.");
            }
        }
    };

    return (
        <div className="main">
            <div className='upper-btn-bar'>
                <button className="btn1" onClick={() => window.location.href = '/orderdetails'}>
                    Orders
                </button>
                <button className="btn1" onClick={() => window.location.href = '/addorder'}>
                    Add Order
                </button>
            </div>
            <div className='heading-bar'>
                <h2>Add Order</h2>
            </div>

            <form className="form" onSubmit={handleSubmit}>
                <div className="main-section">
                    <div className="sec-1">
                        <div className="feild">
                            <label>Order Id:</label>
                            <input type="text" id="order_id" name="order_id" onChange={handleOnChange} />
                            {errors.order_id && <span className="error">{errors.order_id}</span>}
                        </div>
                        <div className="feild">
                            <label>Address:</label>
                            <input type="text" id="address" name="address" onChange={handleOnChange} />
                            {errors.address && <span className="error">{errors.address}</span>}
                        </div>
                        <div className="feild">
                            <label>Total:</label>
                            <input type="text" id="total" name="total" onChange={handleOnChange} />
                            {errors.total && <span className="error">{errors.total}</span>}
                        </div>
                    </div>
                    <div className="sec-2">
                        <div className="feild">
                            <label>Contact Number:</label>
                            <input type="text" id="contact_no" name="contact_no" onChange={handleOnChange} />
                            {errors.contact_no && <span className="error">{errors.contact_no}</span>}
                        </div>
                        <div className="feild">
                            <label>Date:</label>
                            <input type="date" id="date" name="date" onChange={handleOnChange} />
                            {errors.date && <span className="error">{errors.date}</span>}
                        </div>
                    </div>
                </div>
                <div className="form-btn">
                    <button className="btn1" type="submit">Place Order</button>
                </div>
            </form>

            {success && <div className="success-message">Order added successfully!</div>}
        </div>
    );
}

export default Order;
