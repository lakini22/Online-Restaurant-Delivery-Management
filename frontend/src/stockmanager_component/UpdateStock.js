import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import "./css/stock.css"
import Header from './Header';

function UpdateStock() {
    const { id } = useParams();

    const [stockData, setStockData] = useState({
        name: "",
        quantity: "",
        stocktype: "",
        unitPrice: "",
    });

    const navigate = useNavigate();

    useEffect(() => {
        const fetchStockData = async () => {
            try {
                const response = await fetch(`http://localhost:8020/stock/singlestock/${id}`);
                console.log(id)
                const data = await response.json();
                console.log(data);

                if (data.success) {
                    setStockData(data.data);
                } else {
                    console.error(data.message);
                }
            } catch (error) {
                console.error('Error fetching stock details:', error);
            }
        };

        fetchStockData();
    }, [id]);

    const handleInputChange = (e) => {
        setStockData({
            ...stockData,
            [e.target.name]: e.target.value,
        });
    };

    const handleUpdate = async () => {
        try {
            const response = await fetch(`http://localhost:8020/stock/updatestock/`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: stockData._id,
                    ...stockData,
                }),
            });

            const data = await response.json();

            if (data.success) {
                console.log('Stock details updated successfully');
                alert("Stock Data updated successfully!");
                navigate('/allstocks');
            } else {
                console.error(data.message);
                alert(data.message);
            }
        } catch (error) {
            console.error('Error updating stock:', error);
            alert("Error Updating!");
        }
    };

    return (
        <div>
            <div>
                <Header />
            </div>
            <br />
            <div className="container-form">
                <h2>Update Stock</h2>
                <div className="mb-3">
                    <label htmlFor="name" className="form-label">
                        Stock Name
                    </label>
                    <br />
                    <input
                        type="text"
                        className="form-control"
                        id="name"
                        name="name"
                        placeholder="Enter Stock Name"
                        onChange={handleInputChange}
                        value={stockData?.name}
                    />
                </div>
                <br />
                <div className="mb-3">
                    <label htmlFor="quantity" className="form-label">
                        Stock Quantity
                    </label>
                    <br />
                    <input
                        type="number"
                        id='quantity'
                        name='quantity'
                        placeholder='Enter Stock Count'
                        className='form-control'
                        onChange={handleInputChange}
                        value={stockData?.quantity}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="stocktype" className="form-label">
                        Type of the product that is supplied
                    </label>
                    <br />
                    <select
                        className="form-select"
                        id="stocktype"
                        name="stocktype"
                        onChange={handleInputChange}
                        value={stockData?.stocktype || ''}
                    >
                        <option value="" disabled>Select a type</option>
                        <option value="dishes">Dishes</option>
                        <option value="ingredients">Ingredients</option>
                        <option value="cutleries">Cutleries</option>
                        <option value="spice">Spice</option>
                        <option value="containers">Containers</option>
                    </select>
                </div>
                <br />
                <div className="mb-3">
                    <label htmlFor="unitPrice" className="form-label">
                        Price per unit (Rs.)
                    </label>
                    <br />
                    <input
                        type="number"
                        className="form-control"
                        id="unitPrice"
                        name="unitPrice"
                        placeholder="Enter the price per unit in Rupees"
                        onChange={handleInputChange}
                        value={stockData?.unitPrice}
                    />
                </div>
                <br />
                <center>
                    <button onClick={handleUpdate} className="btn">
                        Update
                    </button>
                </center>
            </div>
        </div>
    );
}

export default UpdateStock;
