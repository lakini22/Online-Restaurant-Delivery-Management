import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import '../css/style.css';


function UpdateOrder() {
    const { id } = useParams();

    const [orderdata, setorderdata] = useState({
        name: "",
        product: "",
        quantity: "",
        date: "",
    });

    useEffect(() => {
        const fetchOrderData = async () => {
            try {
                const response = await fetch(`http://localhost:8020/suporder/order_supplier/${id}`);
                const data = await response.json();
                console.log(data);

                if (data.success) {
                    setorderdata(data.data);
                } else {
                    console.error(data.message);
                }
            } catch (error) {
                console.error('Error fetching order data:', error);
            }
        };

        fetchOrderData();
    }, []);

    const handleInputChange = (e) => {
        setorderdata({
            ...orderdata,
            [e.target.name]: e.target.value,
        });
    };

    const handleUpdate = async () => {
        try {
            const response = await fetch(`http://localhost:8020/suporder/updateorder_supplier/`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: orderdata._id,
                    ...orderdata,
                }),
            });

            const data = await response.json();

            if (data.success) {
                console.log('Order updated successfully');
                alert('Order updated successfully');
            } else {
                console.error(data.message);
            }
        } catch (error) {
            console.error('Error updating order:', error);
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
            </div>
            <button
          className="btn1"
          onClick={() => (window.location.href = "/requestStock")}
        >
          Request Stock
        </button>


<div className="headdingbar">
            <h2>Update Order</h2>
            </div>
            <form className="form">
        <div className="main-section">
        <div className="sec-1">
            <div className="feild">
            <label >Supplier / Company Name : </label>
            <input
                        type="text"
                        
                        id="name"
                        name="name"
                        placeholder="Enter Supplier Name"
                        onChange={handleInputChange}
                       
                        value={orderdata.name}
                        
                    />
          </div>
          <div className="feild">
            <label for="product" >
              Product 
            </label>
            
            <input
              type="text"
              id="product"
              name="product"
              placeholder="Enter Product "
              onChange={handleInputChange}
              value={orderdata.product}
            /></div>

</div>
<div className="sec-2">
      
      <div className="feild">
      <label for="quantity" >
              Quantity Needed
            </label>
            
            <input
              type="text"              
              id="quantity"
              name="quantity"
              placeholder="Enter Quantity Needed"
              onChange={handleInputChange}
              value={orderdata.quantity}
            />
            </div>

            <div className="feild">
<label for="date" >
              Date
            </label>
            
            <input
              type="date"
              id="date"
              name="date"
              placeholder="Enter the date"
              onChange={handleInputChange}
              value={orderdata.date}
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
    )
}

export default UpdateOrder;
