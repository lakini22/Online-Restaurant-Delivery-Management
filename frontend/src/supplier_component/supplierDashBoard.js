import { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js';
import '../css/style.css';
import { useReactToPrint } from 'react-to-print';

// Register ChartJS components
ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

function SupplierRepoart() {
    const componentPDF = useRef();
    const [countlist, setcountlist] = useState([]);
    const [customerlist, setcustomerlist] = useState([]);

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

    // Fetch data
    const getfetchdata = async () => {
        try {
            const data = await axios.get('http://localhost:8020/supplier/supplier_count');
            const { count } = data.data;
            setcountlist(count);
            setcustomerlist(data.data.data);
        } catch (err) {
            alert(err);
        }
    };

    useEffect(() => {
        getfetchdata();
    }, []);

    // Sort data by age
    const sortedCustomerList = [...customerlist].sort((a, b) => a.unitPrice - b.unitPrice);

    // Prepare data for the bar chart
    const chartData = {
        labels: sortedCustomerList.map(order => order.unitPrice),
        datasets: [
            {
                label: 'Orders Total',
                data: sortedCustomerList.map(order => order.unitPrice),
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1,
            }
        ]
    };  
  
    return (
        <div className='main'>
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
            {countlist !== null ? (
                <h3>Total Orders: {countlist}</h3>
            ) : (
                <p>Loading...</p>
            )}

            <h3>Orders Details :</h3>
            <div className='container'>

            {/* Content to be printed */}
            <div ref={componentPDF} className='pdf-content'>
                <h2 className='pdf-title'>Total Orders Report</h2>

                {/* Bar chart */}
                <div className='chart-container'>
                    <Bar data={chartData} />
                </div>

                {/* Table */}
                <table>
                    <thead>
                        <tr>
                            <th>Supplier Name</th>
                            <th>Contact Details</th>
                            <th>Email</th>
                            <th>Products</th>
                            <th>Type</th>
                        </tr>
                    </thead>
  
                    <tbody>
                        {sortedCustomerList.map((e) => (
                            <tr key={e.order_id}>
                                  <td>{e.name}</td>
                                <td>{e.phone}</td>
                                <td>{e.email}</td>
                                <td>{e.product}</td>
                                <td>{e.type}</td>
                           
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            </div>
            <div className="form-btn">
            <button className='btn2' onClick={generatePDF}>Download Report</button>
            </div>
        </div>
    );
}

export default SupplierRepoart;
