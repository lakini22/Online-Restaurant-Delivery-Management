import { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import '../css/style.css';
import { useReactToPrint } from 'react-to-print';

function OrderDetails() {
    const componentPDF = useRef();
    const [orders, setOrders] = useState([]);
    const [filteredOrders, setFilteredOrders] = useState([]);
    const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

    const getfetchdata = async () => {
        try {
            const data = await axios.get('http://localhost:8020/order/order');
            if (data.data.success) {
                setOrders(data.data.data);
                setFilteredOrders(data.data.data);  // Initialize with all data
            }
        } catch (err) {
            alert(err);
        }
    };
  
    useEffect(() => {
        getfetchdata();
    }, []);

    const handledelete = async (id) => {
        const isConfirmed = window.confirm('Are you sure you want to delete this order?');
        if (isConfirmed) {
            try {
                const data = await axios.delete('http://localhost:8020/order/order_delete/' + id);
                if (data.data.success) {
                    getfetchdata();
                    alert('Order deleted successfully!');
                }
            } catch (err) {
                alert('Failed to delete the order');
            }
        }
    };
    
    const updateStatus = async (id) => {
        try {
            const data = await axios.put('http://localhost:8020/order/order_update_status', {
                id: id,
                status: 'complete'
            });
            if (data.data.success) {
                getfetchdata();
                alert('Order status updated to complete!');
            }
        } catch (err) {
            alert('Error updating order status');
        }
    };

    const generatePDF = useReactToPrint({
        content: () => componentPDF.current,
        documentTitle: 'Total Orders Report',
        onBeforeGetContent: () => {
            setIsGeneratingPDF(true);
            return Promise.resolve();
        },
        onAfterPrint: () => {
            setIsGeneratingPDF(false);
            alert('Data saved in PDF');
        }
    });

    const handleSearchChange = (e) => {
        const searchKey = e.target.value.toLowerCase();
        const filteredData = orders.filter(order =>
            order && order.order_id && order.order_id.toLowerCase().includes(searchKey)
        );
        setFilteredOrders(filteredData);  // Update filtered orders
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

            <div className='headdingbar'>
                <h2>Total Orders</h2>

                <div className='searchbtn'>
                    <input
                        type="search"
                        onChange={handleSearchChange}
                        placeholder='Order ID'
                        className='in'
                    />
                </div>
            </div>

            <div ref={componentPDF} style={{ width: '100%' }}>
                <table>
                    <thead>
                        <tr>
                            <th>Order Id</th>
                            <th>Address</th>
                            <th>Total</th>
                            <th>Contact Number</th>
                            <th>Date</th>
                            <th>Driver</th>
                            <th>Status</th> {/* New column for Status */}
                            {!isGeneratingPDF && <th>Action</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {filteredOrders.map((order) => (
                            <tr key={order._id}>
                                <td>{order.order_id}</td>
                                <td>{order.address}</td>
                                <td>{order.total}</td>
                                <td>{order.contact_no}</td>
                                <td>{order.date}</td>
                                <td>{order.driver ? order.driver.driver_name : 'Not Assigned'}</td>
                                <td>{order.status}</td> {/* Show order status */}
                                {!isGeneratingPDF && (
                                    <td>
                                        {/* Show the status update button if the order is not complete */}
                                        {order.status !== 'complete' && (
                                            <button
                                                className='btn1'
                                                onClick={() => updateStatus(order._id)}
                                            >
                                                Completed
                                            </button>
                                        )}
                                        {/* Show the Edit Order button only if the order is not complete */}
                                        {order.status !== 'complete' && (
                                            <a className='btn2' href={`/orderupdate/${order._id}`}>Edit </a>
                                        )}
                                        <button className='btn3' onClick={() => handledelete(order._id)}>Delete </button>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <button className='btn2' onClick={generatePDF}>Order Report</button>
        </div>
    );
}

export default OrderDetails;
