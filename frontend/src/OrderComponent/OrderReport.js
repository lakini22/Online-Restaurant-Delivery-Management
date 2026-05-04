import { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js';
import { useReactToPrint } from 'react-to-print';
import '../css/style.css';

// Register ChartJS components
ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

function OrderReport() {
    const componentPDF = useRef();
    const [countlist, setCountlist] = useState(null);  // Total order count
    const [customerlist, setCustomerlist] = useState([]);  // List of orders

    const generatePDF = useReactToPrint({
        content: () => componentPDF.current,
        documentTitle: 'Total Orders Report',
        onBeforeGetContent: () => {
            return Promise.resolve();
        },
        onAfterPrint: () => {
            alert('Data saved in PDF');
        }
    });

    // Fetch data for the orders and total count
    const getfetchdata = async () => {
        try {
            const response = await axios.get('http://localhost:8020/order/order_count');
            const { count, data } = response.data;
            setCountlist(count);  // Set total orders count
            setCustomerlist(data || []);  // Ensure it's an array
        } catch (err) {
            console.error('Error fetching data:', err);
            alert('Failed to fetch data');
        }
    };

    useEffect(() => {
        getfetchdata();
    }, []);

    // Sort orders by total amount
    const sortedCustomerList = Array.isArray(customerlist) ? [...customerlist].sort((a, b) => a.total - b.total) : [];

    // Prepare data for the bar chart
    const chartData = {
        labels: sortedCustomerList.map(order => `Order ${order.order_id}`),  // Use order_id as labels
        datasets: [
            {
                label: 'Order Total',
                data: sortedCustomerList.map(order => order.total),  // Total amount for each order
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1,
            }
        ]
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
            <div className='container'>
                {countlist !== null ? (
                    <h3>Total Orders: {countlist}</h3>
                ) : (
                    <p>Loading...</p>
                )}

                {/* Content to be printed */}
                <div ref={componentPDF} className='pdf-content'>
                    <h2 className='pdf-title'>Total Orders Report</h2>

                    {/* Bar chart for orders total */}
                    <div className='chart-container'>
                        <Bar data={chartData} />
                    </div>

                    {/* Table for displaying order details */}
                    <table>
                        <thead>
                            <tr>
                                <th>Order Id</th>
                                <th>Address</th>
                                <th>Total</th>
                                <th>Contact Number</th>
                                <th>Date</th>
                            </tr>
                        </thead>

                        <tbody>
                            {sortedCustomerList.map((order) => (
                                <tr key={order.order_id}>
                                    <td>{order.order_id}</td>
                                    <td>{order.address}</td>
                                    <td>{order.total}</td>
                                    <td>{order.contact_no}</td>
                                    <td>{order.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Button to generate PDF */}
            <button className='btn2' onClick={generatePDF}>Download Report</button>
        </div>
    );
}

export default OrderReport;
