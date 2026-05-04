import { useState } from "react";
import axios from "axios";
import '../css/style.css';

function Item() {
    const [order, setOrder] = useState({
        item_name: "",
        item_type: "",  // Changed to reflect a selected option
        price: "",
        quantity: "",
    });
    const [image, setImage] = useState(null);
    const [errors, setErrors] = useState({});
    const [successMessage, setSuccessMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // List of predefined item types for the dropdown
    const itemTypes = [
        { value: "", label: "Select Item Type" },
        { value: "Burgers", label: "Burgers" },
        { value: "Beverages", label: "Beverages" },
        { value: "Rice", label: "Rice" },
    ];

    const handleOnChange = (e) => {
        const { value, name } = e.target;
        setOrder((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleImageChange = (e) => {
        setImage(e.target.files[0]);
    };

    const validate = () => {
        const newErrors = {};
        if (!order.item_name) newErrors.item_name = "Item Name is required.";
        if (!order.item_type) newErrors.item_type = "Item Type is required.";
        if (!order.price) newErrors.price = "Price is required.";
        if (order.price && isNaN(order.price)) newErrors.price = "Price must be a number.";
        if (!order.quantity) newErrors.quantity = "Quantity is required.";
        if (order.quantity && isNaN(order.quantity)) newErrors.quantity = "Quantity must be a number.";
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setSuccessMessage("");
        setLoading(true);

        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            setLoading(false);
            return;
        }

        try {
            const formData = new FormData();

            formData.append('item_name', order.item_name);
            formData.append('item_type', order.item_type);
            formData.append('price', order.price);
            formData.append('quantity', order.quantity);
            if (image) formData.append('image', image);

            const response = await axios.post("http://localhost:8020/items/item_create", formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            });

            if (response.data.success) {
                setSuccessMessage("Item added successfully!");
                setOrder({
                    item_name: "",
                    item_type: "",  // Reset the selected item type
                    price: "",
                    quantity: "",
                });
                setImage(null);
                setErrors({});
            }
        } catch (error) {
            console.error("There was an error adding the item:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="main">
            <div className='upper-btn-bar'>
                <button className="btn1" onClick={() => window.location.href = '/itemdetails'}>
                    Items
                </button>
                <button className="btn1" onClick={() => window.location.href = '/additem'}>
                    Add Item
                </button>
            </div>
            <div className='heading-bar'>
                <h2>Add Item</h2>
            </div>

            <form className="form" onSubmit={handleSubmit}>
                <div className="main-section">
                    <div className="sec-1">
                        <div className="feild">
                            <label>Item Name:</label>
                            <input
                                type="text"
                                id="item_name"
                                name="item_name"
                                value={order.item_name}
                                onChange={handleOnChange}
                            />
                            {errors.item_name && <span className="error">{errors.item_name}</span>}
                        </div>
                        <div className="feild">
                            <label>Item Type:</label>
                            <select
                                id="item_type"
                                name="item_type"
                                value={order.item_type}
                                onChange={handleOnChange}
                            >
                                {itemTypes.map((type) => (
                                    <option key={type.value} value={type.value}>
                                        {type.label}
                                    </option>
                                ))}
                            </select>
                            {errors.item_type && <span className="error">{errors.item_type}</span>}
                        </div>
                    </div>
                    <div className="sec-2">
                        <div className="feild">
                            <label>Price:</label>
                            <input
                                type="text"
                                id="price"
                                name="price"
                                value={order.price}
                                onChange={handleOnChange}
                            />
                            {errors.price && <span className="error">{errors.price}</span>}
                        </div>
                        <div className="feild">
                            <label>Quantity:</label>
                            <input
                                type="text"
                                id="quantity"
                                name="quantity"
                                value={order.quantity}
                                onChange={handleOnChange}
                            />
                            {errors.quantity && <span className="error">{errors.quantity}</span>}
                        </div>
                        <div className="feild">
                            <label>Image:</label>
                            <input
                                type="file"
                                id="image"
                                name="image"
                                accept="image/*"
                                onChange={handleImageChange}
                            />
                        </div>
                    </div>
                </div>

                <div className="form-btn">
                    <button className="btn1" type="submit" disabled={loading}>
                        {loading ? "Adding Item..." : "Add Item"}
                    </button>
                </div>
            </form>

            {successMessage && <div className="success-message">{successMessage}</div>}
        </div>
    );
}

export default Item;
