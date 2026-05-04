import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './itemstyle.css';

const ItemDetail = () => {
    const { id } = useParams(); // Get item ID from URL
    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [quantity, setQuantity] = useState(1); // Quantity state
    const navigate = useNavigate();

    useEffect(() => {
        const fetchItemDetails = async () => {
            try {
                setLoading(true);
                const response = await axios.get(`http://localhost:8020/items/item_order/${id}`);
                setItem(response.data.data);
                setLoading(false);
            } catch (err) {
                setError('Error fetching item details');
                setLoading(false);
            }
        };

        fetchItemDetails();
    }, [id]);

    const handleBuy = () => {
        const discount = item.discount_id ? 0.1 : 0; // Example discount of 10%
        const totalPrice = (parseFloat(item.price) * (1 - discount) * quantity).toFixed(2);
        
        navigate('/addpayment', {
            state: {
                itemDetails: item,
                totalPrice,
            },
        });
    };

    if (loading) {
        return <div>Loading item details...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div className="item-detail-container">
            <h1 className="item-name">{item.item_name}</h1>
            <img 
                src={item.imageUrl ? item.imageUrl : '/default-image.png'} 
                alt={item.item_name} 
                className="item-image" 
            />
            <p className="item-price">Price: ${item.price}</p>
            <div>
                <label htmlFor="quantity">Quantity:</label>
                <input 
                    type="number" 
                    id="quantity" 
                    value={quantity} 
                    onChange={(e) => setQuantity(e.target.value)} 
                    min="1"
                />
            </div>
            <button className="buy-button" onClick={handleBuy}>
                Buy
            </button>
        </div>
    );
};

export default ItemDetail;
